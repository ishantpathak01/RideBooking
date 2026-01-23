import React from "react";
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import Navbar from "./component/Navbar";
import HomePage from "./component/HomePage";
import RiderDashboard from "./component/RiderDashboard";
import CustomerDashboard  from "./component/CustomerDashboard";
import Aboutus from"./component/Aboutus";
import Contactus from "./component/Contactus";
import Footer from "./component/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rider" element={<RiderDashboard />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path ="/Home" element ={<HomePage />} />
        <Route path="/Aboutus" element ={<Aboutus />} />
        <Route path="/Contactus" element={<Contactus />} />
      </Routes>
       <Footer/>
    </BrowserRouter>
  );
}

export default App;

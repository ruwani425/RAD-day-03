import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";

const App = () => {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", justifyContent: "space-evenly" }}>
        <Link to="/">Home</Link>
        {/* react router DOM ek atule Link tiyenne.meka hariyata ara href eka wage */}
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/"/>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact/:id" element={<Contact />}></Route>
        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

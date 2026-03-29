import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./FinalProject/Home";
import About from "./FinalProject/About";
import Contact from "./FinalProject/Contact";
import Services from "./FinalProject/Services";
import Cars from "./FinalProject/Cars";

import { ShowroomProvider } from "./ShowroomContext";

export default function App() {
  return (
    <ShowroomProvider>
      <BrowserRouter>

        <div className="header">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/services">Services</Link>
          <Link to="/cars">Cars</Link>
        </div>

        <Routes>

          {/* Nested Routing */}
          <Route path="/" element={<Home />}>
            <Route path="cars" element={<Cars />} />
          </Route>

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/cars" element={<Cars />} />

        </Routes>

      </BrowserRouter>
    </ShowroomProvider>
  );
}
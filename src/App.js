// App.js
import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
// import About from "./pages/About";
import ClientsPage from "./pages/ClientsPage";
// import Services from "./pages/Services";
import Products from "./pages/Products";
import Gallery from "./pages/Gallery";
import ContactPage from "./pages/ContactPage";
import Admin from "./pages/Admin";
import ScrollManager from "./components/ScrollManager";

const App = () => {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/about" element={<About />} /> */}
        <Route path="/clients" element={<ClientsPage />} />
        {/* <Route path="/services" element={<Services />} /> */}
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  );
};

export default App;

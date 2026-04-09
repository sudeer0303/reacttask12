import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";

import Services from "./pages/Services";
import WebDevelopment from "./pages/WebDevelopment";
import AppDevelopment from "./pages/AppDevelopment";
import UIUX from "./pages/UIUX";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/profile" element={<Profile />} />

        {/* Nested Route */}
        <Route path="/services" element={<Services />}>

          <Route path="web" element={<WebDevelopment />} />

          <Route path="app" element={<AppDevelopment />} />

          <Route path="uiux" element={<UIUX />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
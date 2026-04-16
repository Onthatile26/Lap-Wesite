import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Layout/Header";
import Footer from "./Layout/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import Intelligence from "./Pages/Intelligence";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/intelligence" element={<Intelligence />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
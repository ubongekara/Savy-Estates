import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Footer from "./components/footer";
import NavBar from "./components/navbar";
import Services from "./pages/services";
import Properties from "./pages/properties";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/properties" element={<Properties />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

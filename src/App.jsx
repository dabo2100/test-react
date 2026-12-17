import { BrowserRouter, Route, Routes } from "react-router";
import MainHeader from "./Componenets/MainHeader";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";

export default function App() {
  return (
    <BrowserRouter>
      <MainHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<h1>Error 404 | Page Not Found</h1>} />
      </Routes>
      <footer>This is my Footer</footer>
    </BrowserRouter>
  );
}

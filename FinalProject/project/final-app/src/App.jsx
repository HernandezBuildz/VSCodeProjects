// src/App.jsx
import { Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";

import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/About.jsx";
import ProjectsPage from "./pages/Projects.jsx";
import ResumePage from "./pages/Resume.jsx";
import GalleryPage from "./pages/Gallery.jsx";
import ContactPage from "./pages/Contact.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  // AppLayout gives us the header/footer, Routes swaps page content in the middle
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppLayout>
  );
}

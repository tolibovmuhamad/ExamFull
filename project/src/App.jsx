import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HomePage from './Page/HomePage';
import AboutPage from './Page/AboutPage';
import BlogsPage from './Page/BlogsPage';
import CareerPage from './Page/CareerPage.jsx';
import ProjectPage from './Page/ProjectPage';
import ServicePage from './Page/ServicePage';

export default function () {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/services" element={<ServicePage />} />
      </Routes>
    </Router>
  )
}

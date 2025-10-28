import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import WeatherMap from "./Components/WeatherMap";
import ProjectNezamSakhteman from "./Components/CompNCokhteman/ProjectNezamSakhteman";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<WeatherMap />} />
        <Route path="/nezam" element={<ProjectNezamSakhteman />} />
      </Routes>
    </Router>
  );
}

export default App;

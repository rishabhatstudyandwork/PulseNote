// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookAppointment from "./pages/BookAppointment";
import Chat from "./pages/Chat";
import UploadReports from "./pages/UploadReports";
import TrackVitals from "./pages/TrackVitals";
import VisitSummary from "./pages/VisitSummary";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import Footer from "./components/Footer";
import DashboardDoctor from "./pages/DashboardDoctor";
import DashboardAdmin from "./pages/DashboardAdmin";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<BookAppointment />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/upload" element={<UploadReports />} />
            <Route path="/vitals" element={<TrackVitals />} />
            <Route path="/summary" element={<VisitSummary />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/doctor-dashboard" element={<DashboardDoctor />} />
            <Route path="/admin-dashboard" element={<DashboardAdmin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

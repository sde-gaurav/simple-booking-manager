import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import BookingList from "./pages/BookingList";
import CreateBooking from "./pages/CreateBooking";

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<BookingList />} />
          <Route path="/create" element={<CreateBooking />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;

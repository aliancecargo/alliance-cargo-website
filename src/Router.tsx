import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AllianceCargoWebsite from './App';
import QuotePage from './components/QuotePage';

const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AllianceCargoWebsite />} />
        <Route path="/quote" element={<QuotePage />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;

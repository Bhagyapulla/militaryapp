import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard/Dashboard';  // ✅ Make sure this path is correct

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                {/* You can add more routes below */}
                {/* <Route path="/transfers" element={<Transfers />} /> */}
                {/* <Route path="/assignments" element={<Assignments />} /> */}
                {/* <Route path="/purchases" element={<Purchases />} /> */}
            </Routes>
        </Router>
    );
};

export default App;

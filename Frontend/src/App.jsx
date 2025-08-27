import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 🔐 Authentication
import Signup from './components/Auth/SignupForm';
import Login from './components/Auth/LoginForm';

// 📋 Service Requests
import CreateRequest from './components/Requests/CreateRequest';
import MyRequests from './components/Requests/MyRequests';
import AllRequests from './components/Requests/AllRequests';

// 🧾 Audit & Admin
import AuditLogs from './pages/AuditLogs';

// 🧭 Dashboard
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Request Routes */}
        <Route path="/create-request" element={<CreateRequest />} />
        <Route path="/my-requests" element={<MyRequests />} />
        <Route path="/all-requests" element={<AllRequests />} />

        {/* Admin Route */}
        <Route path="/audit-logs" element={<AuditLogs />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Fallback */}
        <Route path="*" element={<h2 style={{ textAlign: 'center' }}>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Signup from './components/Auth/SignupForm';
// import Login from './components/Auth/LoginForm';
// import CreateRequest from './components/Requests/CreateRequest';
// import MyRequests from './components/Requests/MyRequests';
// import AllRequests from './components/Requests/AllRequests';
// import AuditLogs from './pages/AuditLogs';
// import Dashboard from './pages/Dashboard';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/create-request" element={<CreateRequest />} />
//         <Route path="/my-requests" element={<MyRequests />} />
//         <Route path="/all-requests" element={<AllRequests />} />
//         <Route path="/audit-logs" element={<AuditLogs />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="*" element={<h2>Page Not Found</h2>} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
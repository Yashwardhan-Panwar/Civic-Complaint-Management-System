import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import ComplaintForm from './components/ComplaintForm';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <BrowserRouter>
      <nav className="bg-secondary text-white p-4">
        <div className="container mx-auto flex justify-between">
          <Link to="/" className="font-bold text-xl">Complaint Central</Link>
          <div>
            <Link to="/" className="mr-4 hover:underline">File Complaint</Link>
            {!isAdmin ? (
              <Link to="/admin" className="hover:underline">Admin Login</Link>
            ) : (
              <button onClick={() => setIsAdmin(false)} className="hover:underline">Logout</button>
            )}
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<ComplaintForm />} />
          <Route path="/admin" element={
            isAdmin ? (
              <AdminDashboard />
            ) : (
              <AdminLogin onLogin={() => setIsAdmin(true)} />
            )
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
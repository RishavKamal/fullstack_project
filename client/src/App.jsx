import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import ScrollToTop from './components/ScrollToTop';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Analytics from './pages/Analytics';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

const ProtectedRoute = ({ children }) => {
 const { user, loading } = useContext(AuthContext);
 
 if (loading) return <div>Loading...</div>;
 if (!user) return <Navigate to="/login" />;
 
 return (
 <div className="flex h-screen overflow-hidden">
 <Sidebar />
 <div className="flex flex-col flex-1 overflow-hidden">
 <Navbar />
 <main id="scroll-container" className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 ">
 {children}
 </main>
 </div>
 </div>
 );
};

function App() {
 const { user } = useContext(AuthContext);

 return (
 <>
 <ScrollToTop />
 <Routes>
 <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
 <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
 
 <Route path="/" element={
 <ProtectedRoute>
 <Dashboard />
 </ProtectedRoute>
 } />
 
 <Route path="/history" element={
 <ProtectedRoute>
 <History />
 </ProtectedRoute>
 } />

 <Route path="/analytics" element={
 <ProtectedRoute>
 <Analytics />
 </ProtectedRoute>
 } />
 </Routes>
 </>
 );
}

export default App;

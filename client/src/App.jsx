import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext';
import AuthForm from './components/AuthForm';
import TaskList from './components/TaskList';
import ProtectedRoute from './components/ProtectedRoute';
import './index.css';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
      return (
          <div className="loading-screen">
              <div className="glass-card">Loading TaskFlow...</div>
          </div>
      );
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <AuthForm isLogin={true} /> : <Navigate to="/tasks" />} />
        <Route path="/signup" element={!user ? <AuthForm isLogin={false} /> : <Navigate to="/tasks" />} />
        <Route 
          path="/tasks" 
          element={
            <ProtectedRoute>
              <TaskList />
            </ProtectedRoute>
          } 
        />
        <Route path="/" element={<Navigate to={user ? "/tasks" : "/login"} />} />
        <Route path="/unauthorized" element={<div className="glass-card"><h1>Unauthorized</h1><p>You do not have access to this page.</p></div>} />
        <Route path="*" element={<div className="glass-card"><h1>404 - Not Found</h1></div>} />
      </Routes>
    </Router>
  );
}

export default App;

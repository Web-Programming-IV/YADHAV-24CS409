import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Notification from './components/Notification.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import LiveOrders from './pages/LiveOrders.jsx';
import OrderTracking from './pages/OrderTracking.jsx';
import { useSocket } from './context/SocketContext.jsx';

function App() {
  const { toast, dismissToast } = useSocket();

  return (
    <div className="app-shell">
      <Navbar />
      <Notification toast={toast} onDismiss={dismissToast} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/student"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/live-orders"
            element={
              <ProtectedRoute>
                <LiveOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/track/:orderId"
            element={
              <ProtectedRoute>
                <OrderTracking />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <footer className="footer">
        FreshBite – Smart Canteen | Experiment 7: Real-Time Web Application using WebSockets &amp; Socket.IO
      </footer>
    </div>
  );
}

export default App;

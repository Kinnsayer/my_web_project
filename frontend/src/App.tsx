import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import DashboardLayout from "./components/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuthStore } from "./store/authStore";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tariffs from "./pages/Tariffs";
import Knowledge from "./pages/Knowledge";
import KnowledgeArticle from "./pages/KnowledgeArticle";
import Contacts from "./pages/Contacts";
import Dashboard from "./pages/Dashboard";
import Consumption from "./pages/Consumption";
import MeterReadings from "./pages/MeterReadings";
import PaymentHistory from "./pages/PaymentHistory";
import ProfileSettings from "./pages/ProfileSettings";
import NotFound from "./pages/NotFound";

function App() {
  const loadFromStorage = useAuthStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Публичные */}
        <Route path="/" element={<Home />} />
        <Route path="/tariffs" element={<Tariffs />} />
        <Route path="/knowledge" element={<Knowledge />} />
        <Route path="/knowledge/:slug" element={<KnowledgeArticle />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Защищённые — Личный кабинет */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/consumption" element={<Consumption />} />
          <Route path="/dashboard/meters" element={<MeterReadings />} />
          <Route path="/dashboard/history" element={<PaymentHistory />} />
          <Route path="/dashboard/settings" element={<ProfileSettings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import ForgotPassword from "./pages/ForgotPassword";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import VerifyOTP from "./pages/VerifyOTP";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white transition-all duration-300">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password"element={<ForgotPassword />}/>
        <Route
  path="/verify-otp"
  element={<VerifyOTP />}
/>
      </Routes>
    </div>
  );
}

export default App;
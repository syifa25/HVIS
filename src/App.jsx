
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/home/Home";
import FeaturePlaceholder from "./pages/FeaturePlaceholder";
import Ethics from "./pages/ethics/Ethics";
import Simulation from "./pages/simulation/simulation";
import EtikaGame from "./pages/game/EtikaGame";
import Simulation from "./pages/simulation/Simulation";
import CitizenVoice from "./pages/citizen-voice/CitizenVoice";
import Reminders from "./pages/reminders/Reminders";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ethics" element={<Ethics />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/game" element={<EtikaGame />} />
          <Route path="/citizen-voice" element={<CitizenVoice />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/:feature" element={<FeaturePlaceholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

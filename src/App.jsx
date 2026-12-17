import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/home/Home";
import FeaturePlaceholder from "./pages/FeaturePlaceholder";
import Ethics from "./pages/ethics/Ethics";
import Simulation from "./pages/simulation/Simulation";
import EtikaGame from "./pages/game/EtikaGame";
import CitizenVoice from "./pages/citizen-voice/CitizenVoice";
import Reminders from "./pages/reminders/Reminders";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import AdminRegister from "./pages/admin/AdminRegister";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        {/* Website HVIS umum / preview */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ethics" element={<Ethics />} />
          <Route path="/game" element={<EtikaGame />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/citizen-voice" element={<CitizenVoice />} />
          <Route path="/reminders" element={<Reminders />} />
        </Route>

        {/* Website masing-masing komunitas */}
        <Route path="/:regionSlug" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="ethics" element={<Ethics />} />
          <Route path="game" element={<EtikaGame />} />
          <Route path="simulation" element={<Simulation />} />
          <Route path="citizen-voice" element={<CitizenVoice />} />
          <Route path="reminders" element={<Reminders />} />
        </Route>

        {/* Halaman fallback */}
        <Route path="*" element={<FeaturePlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

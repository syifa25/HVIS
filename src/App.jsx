
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/home/Home";
import FeaturePlaceholder from "./pages/FeaturePlaceholder";
import Ethics from "./pages/ethics/Ethics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ethics" element={<Ethics />} />
<Route path="/:feature" element={<FeaturePlaceholder />} />
          <Route
            path="/:feature"
            element={<FeaturePlaceholder />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

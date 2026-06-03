import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/landingpage" element={<LandingPage />} />
        <Route path="/loginpage" element={<LoginPage />} />
      </Routes>

    </BrowserRouter>
  );
}
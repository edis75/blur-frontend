import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Enterprises from "./Enterprises";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enterprises" element={<Enterprises />} />
        {/* Tanımsız path’ler için fallback */}
        <Route path="*" element={<div>404</div>} />
      </Routes>
    </BrowserRouter>
  );
}

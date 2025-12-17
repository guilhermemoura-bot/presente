import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import OutraPagina from "./pages/outrapagina";
import Pagina2 from "./pages/pagina2";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/outra" element={<OutraPagina />} />
      <Route path="/pagina2" element={<Pagina2 />} />
    </Routes>
  );
}

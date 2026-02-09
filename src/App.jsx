import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import LocationView from "./components/LocationView";

function App() {
  return (
    <div className="min-h-screen relative font-sans text-gray-900 scroll-smooth">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/location/:id" element={<LocationView />} />
      </Routes>
    </div>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SocketProvider } from "./context/SocketContext.jsx";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar.jsx";
import Landing from "./components/Landing.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  return (
    <SocketProvider>
      <Router>
        <Navbar />
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </SocketProvider>
  );
}

export default App;

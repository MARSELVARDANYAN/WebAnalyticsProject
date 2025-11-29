import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./pages/Home";
import Replay from "./pages/Replay";

const App = () => {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/replay/:sessionId" element={<Replay />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;

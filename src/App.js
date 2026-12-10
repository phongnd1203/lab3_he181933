import { Container } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";

import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Students } from "./pages/Students";
import { StudentDetail } from "./pages/StudentDetail";
import { Favorites } from "./pages/Favorites";

function App() {
  return (
    <>
      <Navbar />
      <Container className="py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Doctors from "./Pages/Doctors";
import Departments from "./Pages/Departments";
import DoctorDetails from "./Pages/DoctorDetails";
import Appointments from "./Pages/Appointments";

import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/doctors/:id" element={<DoctorDetails />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

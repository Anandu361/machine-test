import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import AddMedicine from "./pages/AddMedicine";
import EditMedicine from "./pages/EditMedicine";
import MedicineList from "./pages/MedicineList";
import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedLayout from "./components/ProtectedLayout";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* Auth check */}
      <Route element={<ProtectedRoute />}>
        {/* Layout after auth */}
        <Route element={<ProtectedLayout />}>
          <Route path="/add" element={<AddMedicine />} />
          <Route path="/medicines" element={<MedicineList />} />
          <Route path="/edit/:id" element={<EditMedicine />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

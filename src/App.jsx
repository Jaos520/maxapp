import { Routes, Route } from "react-router-dom";
import Profile from "./pages/Profile";
import Repairs from "./pages/Repairs";
import Inspections from "./pages/Inspections";
import Documents from "./pages/Documents";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Profile />} />
        <Route path="/inspections" element={<Inspections />} />
        <Route path="/repairs" element={<Repairs />} />
        <Route path="/documents" element={<Documents />} />
      </Route>
    </Routes>
  );
}

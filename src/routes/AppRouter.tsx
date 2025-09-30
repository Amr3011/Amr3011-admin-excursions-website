import { Routes, Route } from "react-router-dom";
import Excursions from "../components/excursions/excursions";
import Boats from "../components/Hotel/Boats";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Excursions />} />
      <Route path="/excursions" element={<Excursions />} />
      <Route path="/boats" element={<Boats />} />
    </Routes>
  );
};

export default AppRouter;

import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";

import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";

import Login from "../pages/Login";

import Dashboard from "../pages/Dashboard";

import Unauthorized from "../pages/Unauthorized";

import NotFound from "../pages/NotFound";

import ComingSoon from "../pages/ComingSoon";

import ProtectedRoute from "./ProtectedRoute";

import GuestRoute from "./GuestRoute";
import Students from "../pages/students/Students";
import StudentForm from "../pages/students/StudentForm";
import StudentDetails from "../pages/students/StudentDetails";
import StudentEdit from "../pages/students/StudentEdit";

function AppRoutes() {
  return (
    <Routes>
      {/* Public application layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />

        {/* Guest-only route */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />
      </Route>

      {/* Protected application routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin", "staff"]} />}>
        {/* Authenticated application layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/students" element={<Students />} />
          <Route path="/students/create" element={<StudentForm />} />
          <Route
            path="/students/:id/edit"
            element={<StudentEdit />}
          />
          <Route path="/students/:id" element={<StudentDetails />} />

          <Route
            path="/courses"
            element={<ComingSoon title="Course Management" />}
          />

          <Route
            path="/teachers"
            element={<ComingSoon title="Teacher Management" />}
          />
        </Route>
      </Route>

      {/* Invalid URL */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;

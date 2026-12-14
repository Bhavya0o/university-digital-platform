import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Landing from "./Landing";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
import Announcements from "./Sidebar/Announcements";
import Assistant from "./Sidebar/Assistant";
import Homee from "./Sidebar/Homee";
import MyCourses from "./Sidebar/My Courses";
import Profile from "./Sidebar/Profile";
import Settings from "./Sidebar/Settings";
import Timetable from "./Sidebar/Timetable";
import Gen from "./Sidebar/Gen";
import ProtectedRoutes from "./Protectedroutes";
import Results from "./pages/Results";
import Library from "./pages/Library";
import Assignments from "./pages/Assignments";
import StudentHome from "./StudentHome";
import ContactForm from "./ContactFom";
import Contact from "./Contact";
import StudentLayout from "./StudentLayout";

// Students get the sidebar layout; teachers see shared pages without it
function StudentShell() {
  let role;
  try {
    role = JSON.parse(localStorage.getItem("user"))?.role;
  } catch {
    role = undefined;
  }
  return role === "teacher" ? <Outlet /> : <StudentLayout />;
}

function App() {
  
  // 1. Define the shared state here
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      category: "Academic",
      title: "Spring Registration Open",
      desc: "Enrollment for the Spring 2024 semester is now open for all senior students.",
    },

    {
      id: 2,
      category: "Service",
      title: "Campus Connectivity Upgrade",
      desc: "Wi-Fi services in the Main Library will be briefly interrupted this Friday for maintenance.",
    }
  ]);


const [schedule, setSchedule] = useState([
  { id: 1, code: "CS101", name: "Intr. to Computer Science", time: "09:00 AM", day: "Monday" },
  { id: 2, code: "MATH201", name: "Calculus II", time: "11:00 AM", day: "Monday" }
]);




return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Contact" element={<Contact/>} />
        
        
       <Route
  path="/Home"
  element={
    <ProtectedRoutes>
      <Home announcements={announcements} schedule={schedule} />
    </ProtectedRoutes>
  }
/>

        {/* Student pages: the sidebar stays on all of these */}
        <Route element={<StudentShell />}>
          <Route path="/StudentHome" element={<StudentHome announcements={announcements} schedule={schedule} />} />
          <Route path="/student-home" element={<StudentHome announcements={announcements} schedule={schedule} />} />
          <Route path="/courses" element={<MyCourses />} />
          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/My Courses" element={<MyCourses />} />
          <Route path="/Results" element={<Results />} />
          <Route path="/results" element={<Results />} />
          <Route path="/Assignments" element={<Assignments />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/Timetable" element={<Timetable schedule={schedule} setSchedule={setSchedule} />} />
          <Route path="/timetable" element={<Timetable schedule={schedule} setSchedule={setSchedule} />} />
          <Route path="/Library" element={<Library />} />
          <Route path="/library" element={<Library />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Settings" element={<Settings />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/Announcements" element={<Announcements announcements={announcements} setAnnouncements={setAnnouncements} />} />
          <Route path="/announcements" element={<Announcements announcements={announcements} setAnnouncements={setAnnouncements} />} />
        </Route>

        <Route path="/Assistant" element={<Assistant />} />
        <Route path="/Homee" element={<Homee />} />
        <Route path="/Gen" element={<Gen />} />
        <Route path="/ContactForm" element={<ContactForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
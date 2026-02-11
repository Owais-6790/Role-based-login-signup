import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/admin";
import User from "./pages/user";
import Forgotpassword from "./pages/forgotpassword";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/Signup" element={<Signup />} />
      <Route path="/Admin" element={<Admin />} />
      <Route path="/user" element={<User />} />
      <Route path="/password" element={<Forgotpassword />} />
    </Routes>
  );
};

export default App;

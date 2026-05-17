import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import "./index.css";
import Home from "./components/Home";
import Tasks from "./components/Tasks";
import Login from "./components/Login";
import Register from "./components/Register";


function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Task Manager</Link>
          <div>
            <Link className="btn btn-light mx-2" to="/">Home</Link>
            <Link className="btn btn-light mx-2" to="/tasks">Tasks</Link>
            <Link className="btn btn-light mx-2" to="/login">Login</Link>
            <Link className="btn btn-light mx-2" to="/register">Register</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;

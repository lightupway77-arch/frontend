import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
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
  );
}
export default Navbar;

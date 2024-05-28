import { NavLink } from "react-router-dom";

function Root() {
  return (
    <div>
      <div>
        <h2>Payroll App</h2>
        <p>WELCOME</p>
      </div>
      <div>
        <NavLink to="/register">Register</NavLink>
        <br />
        <NavLink to="/login">Login</NavLink>
      </div>
    </div>
  );
}

export default Root;

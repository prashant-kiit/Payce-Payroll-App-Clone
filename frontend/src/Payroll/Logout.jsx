import { NavLink } from "react-router-dom";

function Logout() {
  console.log("Logout Running");

  return (
    <div>
      <div>
        <NavLink to="/">
          <h2>Payroll App</h2>
        </NavLink>
      </div>
      <div>
        <p>You are logged out</p>
        <NavLink to="/login">Login</NavLink>
      </div>
    </div>
  );
}

export default Logout;

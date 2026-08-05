import { NavLink } from "react-router-dom";
import useAuth from "./customHook/useAuth";

function PayHome() {
  console.log("Pay Home Running");

  const { isLoggedIn, validUser } = useAuth();

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>PAY HOME</p>
          <p>User : {validUser}</p>
        </div>
        <div>
          <NavLink to={`/home/payHome/drive`}>Pay Drive</NavLink>
          <br />
          <NavLink to={`/home/payHome/history`}>Pay History</NavLink>
        </div>
        <div>
          <br />
          <NavLink to={`/home`}>Home</NavLink>
        </div>
      </div>
    );
}

export default PayHome;

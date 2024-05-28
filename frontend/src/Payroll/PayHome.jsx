import { useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import LoginContext from "./context/LoginContext";

function PayHome() {
  console.log("Pay Home Running");

  const { username } = useParams();
  const { isLoggedIn, setIsLoggedIn } = useContext(LoginContext);

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>PAY HOME</p>
        </div>
        <div>
          <br />
          <NavLink to={`/home/${username}/payHome/drive`}>Pay Drive</NavLink>
          <br />
          <NavLink to={`/home/${username}/payHome/history`}>
            Pay History
          </NavLink>
        </div>
        <div>
          <br />
          <NavLink to={`/home/${username}`}>Home</NavLink>
        </div>
      </div>
    );
}

export default PayHome;

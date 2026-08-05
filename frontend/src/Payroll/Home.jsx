import { NavLink, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function Home() {
  console.log("Home Running");

  const { isLoggedIn, setIsLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const logoutGet = useMutation({
    mutationFn: async () => {
      await getLogout();
    },
  });

  const getLogout = async () => {
    const response = await axios.get("http://127.0.0.1:3000/app/logout", {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log(response);

    setIsLoggedIn(response.data.isVerified);

    if (!response.data.isVerified) {
      setTimeout(() => {
        navigate("/logout");
      }, 0);
    }
  };

  if (isLoggedIn)
    return (
      <div>
        <div>
          <NavLink to="/">
            <h2>Payroll App</h2>
          </NavLink>
          <p>Hi {validUser}, Welcome Home</p>
        </div>
        <div>
          <p>Go to below Links :</p>
        </div>
        <div>
          <NavLink to={"/home/organization"}>Organization</NavLink>
          <br />
          <NavLink to={"/home/salaryComponents"}>Salary Component List</NavLink>
          <br />
          <NavLink to={"/home/salaryTemplates"}>Salary Template List</NavLink>
          <br />
          <NavLink to={"/home/employees"}>Employee List</NavLink>
          <br />
          <NavLink to={"/home/payHome"}>Pay Home</NavLink>
          <br />
          <br />
          <button
            onClick={() => {
              logoutGet.mutate();
            }}
          >
            Logout
          </button>
          {logoutGet.isPending && "Loading"}
          {logoutGet.isError && "Logout Failed"}
        </div>
      </div>
    );
}

export default Home;

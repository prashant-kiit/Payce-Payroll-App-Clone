import { useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import LoginContext from "./context/LoginContext";

function Home() {
  const { username } = useParams();

  const { isLoggedIn, setIsLoggedIn } = useContext(LoginContext);

  const isLoginPost = useMutation({
    mutationFn: async () => {
      await postIsLogin();
    },
  });

  const postIsLogin = async () => {
    const response = await axios.post(
      `http://127.0.0.1:3000/app/loginStatus/${username}`,
      {
        isLogin: false,
      },
      {
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      }
    );

    console.log(response.data.isLogin);

    setIsLoggedIn(response.data.isLogin);
  };

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>Hi {username}, Welcome Home</p>
        </div>
        <div>
          <p>Go to below Links :</p>
        </div>
        <div>
          <NavLink to={`/home/${username}/organization`}>Organization</NavLink>
          <br />
          <NavLink to={`/home/${username}/salaryComponents`}>
            Salary Component List
          </NavLink>
          <br />
          <NavLink to={`/home/${username}/salaryTemplates`}>
            Salary Template List
          </NavLink>
          <br />
          <NavLink to={`/home/${username}/employees`}>Employee List</NavLink>
          <br />
          <NavLink to={`/home/${username}/payHome`}>Pay Home</NavLink>
          <br />
          <br />
          <button
            onClick={() => {
              isLoginPost.mutate();
            }}
          >
            Logout
          </button>
        </div>
      </div>
    );

  return (
    <div>
      <div>
        <h2>Payroll App</h2>
      </div>
      <div>
        <p>You are logged out</p>
        <NavLink to="/login">Login</NavLink>
      </div>
    </div>
  );
}

export default Home;

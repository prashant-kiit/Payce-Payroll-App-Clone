import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { NavLink, useParams } from "react-router-dom";

function Home() {
  const { username } = useParams();

  const isLoginGet = useQuery({
    queryKey: ["isLoginGet", username],
    queryFn: async () => {
      return await getIsLogin();
    },
  });

  const isLoginPost = useMutation({
    mutationFn: async () => {
      return await postIsLogin();
    },
  });

  const getIsLogin = async () => {
    const response = await axios.get(
      `http://127.0.0.1:3000/app/loginStatus/${username}`,
      {
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      }
    );

    console.log(response.data.isLogin);

    return response.data.isLogin;
  };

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

    return response.data.isLogin;
  };

  if (isLoginGet.data)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>Hi {username}, Welcome Home</p>
        </div>
        <div> Go to below Links : </div>
        <div>
          <br />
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
              console.log("checker");
              isLoginPost.mutate();
              window.location.reload();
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

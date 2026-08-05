import { NavLink, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useState } from "react";
import useAuth from "./customHook/useAuth";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function Login() {
  console.log("Login running");

  const { isLoggedIn, setIsLoggedIn } = useAuth(true);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm();

  const loginPost = useMutation({
    mutationFn: async () => {
      await postLogin();
    },
  });

  const postLogin = async () => {
    const response = await axios.post(
      "http://127.0.0.1:3000/app/login",
      {
        username: getValues("username"),
        password: getValues("password"),
      },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    setIsLoggedIn(response.data.isVerified);

    if (response.data.isVerified) {
      console.log("LOGGED IN");
      setTimeout(() => {
        navigate("/home");
      }, 0);
    }

    reset();
  };

  if (!isLoggedIn)
    return (
      <div>
        <div>
          <NavLink to="/">
            <h2>Payroll App</h2>
          </NavLink>
          <p>LOGIN</p>
        </div>
        <div>
          <form
            onSubmit={handleSubmit(() => {
              loginPost.mutate();
            })}
            autoComplete="off"
          >
            <label htmlFor="username">Username </label>
            <input
              id="username"
              {...register("username", {
                required: "Username is required",
                validate: (value) =>
                  emailRegex.test(value) || "Username must be a email",
              })}
              type="email"
              placeholder="username"
            />
            {errors.username && <p>{errors.username.message}</p>}
            <br />
            <label htmlFor="password">Password </label>
            <input
              id="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 5,
                  message: "Password must have atleast 5 characters",
                },
              })}
              type="text"
              placeholder="password"
            />
            {errors.password && <p>{errors.password.message}</p>}
            <br />
            <button type="submit">Login</button>
            <br />
            {loginPost.isPending && "Loading"}
            {loginPost.isError && "Login Failed"}
          </form>
        </div>
      </div>
    );
}

export default Login;

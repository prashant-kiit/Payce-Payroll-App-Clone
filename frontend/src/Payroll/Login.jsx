import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useContext } from "react";
import LoginContext from "./context/LoginContext";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function Login() {
  console.log("Register running");

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const { isLoggedIn, setIsLoggedIn } = useContext(LoginContext);

  const credentialPost = useMutation({
    mutationFn: async () => {
      await postCredential();
    },
  });

  const postCredential = async () => {
    const response = await axios.post(
      "http://127.0.0.1:3000/app/login",
      {
        username: getValues("username"),
        password: getValues("password"),
        isLogin: true,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    if (response.data.isLogin) {
      setIsLoggedIn(response.data.isLogin);

      const username = getValues("username");
      setTimeout(() => {
        navigate(`/home/${username}`);
      }, 0);
    }

    reset();
  };

  return (
    <div>
      <div>
        <h2>Payroll App</h2>
        <p>LOGIN</p>
      </div>
      <div>
        <form
          onSubmit={handleSubmit(() => {
            credentialPost.mutate();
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
                message: "Password must have atleast 10 characters",
              },
            })}
            type="text"
            placeholder="password"
          />
          {errors.password && <p>{errors.password.message}</p>}
          <br />
          <button type="submit">Login</button>
          <br />
          {credentialPost.isPending && "Loading"}
          {credentialPost.isError && "Login Failed"}
        </form>
      </div>
    </div>
  );
}

export default Login;

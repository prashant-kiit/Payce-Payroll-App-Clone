import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import axios from "axios";
import { NavLink } from "react-router-dom";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function Register() {
  console.log("Register running");

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm();

  const userPost = useMutation({
    mutationFn: async () => {
      await postUser();
    },
  });

  const postUser = async () => {
    const response = await axios.post(
      "http://127.0.0.1:3000/app/register",
      {
        empId: getValues("empId"),
        name: getValues("name"),
        username: getValues("username"),
        password: getValues("password"),
        role: getValues("role"),
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response.data.data);

    reset();
  };

  if (userPost.isSuccess) {
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>REGISTRATION</p>
        </div>
        <div>
          <p>Registration Successful</p>
          <NavLink to="/login">Login</NavLink>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <NavLink to="/">
          <h2>Payroll App</h2>
        </NavLink>
        <p>REGISTRATION</p>
      </div>
      <div>
        <form
          onSubmit={handleSubmit(() => {
            userPost.mutate();
          })}
          autoComplete="off"
        >
          <label htmlFor="empId">Employee Id </label>
          <input
            id="empId"
            {...register("empId", {
              required: "Employee Id is required",
            })}
            type="text"
            placeholder="empId"
          />
          {errors.empId && <p>{errors.empId.message}</p>}
          <br />
          <label htmlFor="name">Name </label>
          <input
            id="name"
            {...register("name", {
              required: "Employee Name is required",
            })}
            type="text"
            placeholder="name"
          />
          {errors.name && <p>{errors.name.message}</p>}
          <br />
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
          <label htmlFor="confirmPassword">Confirm Password </label>
          <input
            id="confirmPassword"
            {...register("confirmPassword", {
              required: "Confirm Password is required",
              validate: (value) =>
                value === getValues("password") || "Password must match",
            })}
            type="text"
            placeholder="confirm password"
          />
          {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
          <br />
          <label>Role </label>
          <input
            id="role1"
            value="Admin"
            {...register("role", {
              required: "Role is required",
            })}
            type="radio"
            placeholder="role"
          />
          <label htmlFor="role1">Admin </label>
          <input
            id="role2"
            value="Non-Admin"
            {...register("role", {
              required: "Role is required",
            })}
            type="radio"
            placeholder="role"
          />
          <label htmlFor="role2">Non - Admin </label>
          {errors.role && <p>{errors.role.message}</p>}
          <br />
          <button>Submit</button>
          <br />
          {userPost.isPending && "Loading"}
          {userPost.isError && JSON.stringify(userPost.error.message)}
        </form>
      </div>
    </div>
  );
}

export default Register;

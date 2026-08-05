import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function SalaryComponentAdder() {
  console.log("Salary Component Adder Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm();

  const salaryComponentPost = useMutation({
    mutationFn: async () => {
      await postSalaryComponent();
    },
  });

  const postSalaryComponent = async () => {
    const response = await axios.post(
      "http://127.0.0.1:3000/app/salaryComponent",
      {
        name: getValues("name"),
        payType: getValues("payType"),
        calculationType: getValues("calculationType"),
        amount: getValues("amount"),
      },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    if (response.data.isValid === false) {
      setTimeout(() => {
        navigate("/logout");
      }, 0);
    }

    reset();
  };

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>ADD SALARY COMPONENT</p>
          <p>User : {validUser}</p>
        </div>
        <div>
          <form
            onSubmit={handleSubmit(() => {
              salaryComponentPost.mutate();
            })}
          >
            <label htmlFor="name">Component Name</label>
            <br />
            <input
              name="name"
              {...register("name", {
                required: "Component Name is required",
              })}
              type="text"
              placeholder="component name"
            />
            <br />
            {errors.name && <p>Error : {`${errors.name.message}`}</p>}

            <label htmlFor="payType">Pay Type</label>
            <br />
            <select name="payType" {...register("payType")}>
              <option value="fixed">Fixed</option>
              <option value="variable">Variable</option>
            </select>
            <br />

            <label htmlFor="calculationType">Calculation Type</label>
            <br />
            <select name="calculationType" {...register("calculationType")}>
              <option value="absolute">Absolute</option>
              <option value="percentage">Percentage</option>
            </select>
            <br />

            <label htmlFor="amount">Amount</label>
            <br />
            <input
              name="amount"
              {...register("amount", {
                required: "Amount is required",
                validate: (value) =>
                  value >= 0 || "Amount must be equal to or greater than zero",
              })}
              type="number"
              placeholder="amount"
            />
            <br />
            {errors.amount && <p>Error : {`${errors.amount.message}`}</p>}

            <button type="submit">Submit</button>
          </form>
          {salaryComponentPost.isPending && <p>Loading...</p>}
          {salaryComponentPost.isError && (
            <p>Submit Failed. Error : {salaryComponentPost.error}</p>
          )}
          {salaryComponentPost.isSuccess && <p>Submitted Successfully</p>}
        </div>
        <div>
          <br />
          <NavLink to={"/home/salaryComponents"}>Salary Component List</NavLink>
        </div>
      </div>
    );
}

export default SalaryComponentAdder;

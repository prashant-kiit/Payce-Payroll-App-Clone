import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function SalaryComponentEditor() {
  console.log("Salary Component Editor Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const { name } = useParams();

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    setValue,
    formState: { errors },
  } = useForm({
    // defaultValues: async () => {
    //   const defaultData = await getSalaryComponent(name);
    //   return {
    //     name: defaultData.name,
    //     payType: defaultData.payType,
    //     calculationType: defaultData.calculationType,
    //     amount: defaultData.amount,
    //   };
    // },
  });

  const salaryComponentGet = useQuery({
    queryKey: ["salaryComponent", name],
    queryFn: async () => {
      await getSalaryComponent(name);
      return true;
    },
  });

  const salaryComponentPut = useMutation({
    mutationFn: async () => {
      await putSalaryComponent();
    },
  });

  const getSalaryComponent = async (name) => {
    // try {
    const response = await axios.get(
      `http://127.0.0.1:3000/app/salaryComponent/${name}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    setValue("name", response.data[0].name);
    setValue("payType", response.data[0].payType);
    setValue("calculationType", response.data[0].calculationType);
    setValue("amount", response.data[0].amount);

    // return response.data[0];
    // } catch (error) {
    //   console.log("Client Error");
    //   console.log(error);
    //   setError("deleteError", {
    //     type: "custom",
    //     message: `Status = ${error.response.status}, Status Text = ${error.response.statusText}, Error Message = ${error.message} and Error Body = ${error.response.data.data}`,
    //   });
    // }
  };

  const putSalaryComponent = async () => {
    try {
      const response = await axios.put(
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
    } catch (error) {
      console.log("Client Error");
      console.log(error);
      setError("putError", {
        type: "custom",
        message: `Status = ${error.response.status}, Status Text = ${error.response.statusText}, Error Message = ${error.message} and Error Body = ${error.response.data.data}`,
      });
    }
  };

  if (salaryComponentGet.isError) {
    return (
      <div>
        <p>Data Fetch Failed. {JSON.stringify(salaryComponentGet.error)}</p>
        <button
          onClick={() => {
            window.location.reload();
          }}
        >
          Reload
        </button>
        <br />
        <NavLink to={"/home/organization"}>Edit Organizaton</NavLink>
      </div>
    );
  }

  if (salaryComponentGet.isLoading) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  }

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>EDIT SALARY COMPONENT</p>
          <p>User : {validUser}</p>
        </div>
        <div>
          <form
            onSubmit={handleSubmit(() => {
              salaryComponentPut.mutate();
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
              disabled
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
            {errors.amount && <p>Error : {errors.amount.message}</p>}

            <button type="submit">Submit</button>
          </form>
        </div>
        {salaryComponentPut.isPending && <p>Loading...</p>}
        {salaryComponentPut.isError && (
          <p>
            Submit Failed. Error : {JSON.stringify(salaryComponentPut.error)}
          </p>
        )}
        {salaryComponentPut.isSuccess && <p>Submitted Successfully</p>}
        <div>
          <br />
          <NavLink to={`/home/salaryComponents`}>Salary Component List</NavLink>
        </div>
      </div>
    );
}

export default SalaryComponentEditor;

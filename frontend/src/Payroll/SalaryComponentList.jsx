import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function SalaryComponentList() {
  console.log("Salary Component List Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const [salaryComponents, setSalaryComponents] = useState([]);

  const salaryComponentsGet = useQuery({
    queryKey: ["salaryComponents"],
    queryFn: async () => {
      await getSalaryComponents();
      return true;
    },
  });

  const salaryComponentDelete = useMutation({
    mutationFn: async (name) => {
      await deleteSalaryComponent(name);
      await getSalaryComponents();
    },
  });

  const getSalaryComponents = async () => {
    const response = await axios.get(
      "http://127.0.0.1:3000/app/salaryComponents",
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    setSalaryComponents(response.data);
  };

  const deleteSalaryComponent = async (name) => {
    const response = await axios.delete(
      `http://127.0.0.1:3000/app/salaryComponent/${name}`,
      {
        withCredentials: true,
      }
    );

    console.log(response);

    if (response.data.isValid === false) {
      setTimeout(() => {
        navigate("/logout");
      }, 0);
    }
  };

  if (salaryComponentsGet.isError) {
    return (
      <div>
        <p>
          {JSON.stringify(
            "Error code = " +
              salaryComponentsGet.error.response.status +
              " and message = " +
              salaryComponentsGet.error.message +
              " and body = " +
              salaryComponentsGet.error.response.data.data
          )}
        </p>
        <button
          onClick={() => {
            window.location.reload();
          }}
        >
          Reload
        </button>
        <br />
        <NavLink to={"/home/salaryComponents/add"}>
          Add Salary Component
        </NavLink>
      </div>
    );
  }

  if (salaryComponentsGet.isLoading) {
    return <p>Loading...</p>;
  }

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>SALARY COMPONENT LIST</p>
          <p>User : {validUser}</p>
        </div>
        <div>
          <NavLink to={"/home/salaryComponents/add"}>
            Add Salary Component
          </NavLink>
        </div>
        <br />
        <div>
          <table key={"saltable"}>
            <tbody>
              <tr key={"header"}>
                <th key={"nameheader"}>Name</th>
                <th key={"payTheader"}>Pay Type</th>
                <th key={"calTheader"}>Calculation Type</th>
                <th key={"amtheader"}>Amount</th>
                <th key={"actheader"}>Action</th>
              </tr>
              {salaryComponents?.map((salaryComponent) => (
                <tr key={`row${salaryComponent.name}`}>
                  <td key={`name${salaryComponent.name}`}>
                    {" "}
                    <NavLink
                      key={`navlink${salaryComponent.name}`}
                      to={`/home/salaryComponents/${salaryComponent.name}`}
                    >
                      {salaryComponent.name}
                    </NavLink>
                  </td>
                  <td key={`payT${salaryComponent.name}`}>
                    {salaryComponent.payType}
                  </td>
                  <td key={`calT${salaryComponent.name}`}>
                    {salaryComponent.calculationType}
                  </td>
                  <td key={`amt${salaryComponent.name}`}>
                    {salaryComponent.amount}
                  </td>
                  <td key={`action${salaryComponent.name}`}>
                    <button
                      key={`delete${salaryComponent.name}`}
                      onClick={async () => {
                        salaryComponentDelete.mutate(salaryComponent.name);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {salaryComponentDelete.isLoading && <p>Deleting...</p>}
          {salaryComponentDelete.isError && (
            <p>Delete Failed. Error : {salaryComponentDelete.error}</p>
          )}
          {salaryComponentDelete.isSuccess && <p>Deleted Successfully</p>}
          <div>
            <br />
            <NavLink to={"/home"}>Home</NavLink>
          </div>
        </div>
      </div>
    );
}

export default SalaryComponentList;

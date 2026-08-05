import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function SalaryTemplateList() {
  console.log("Salary Template List Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const [salaryTemplates, setSalaryTemplates] = useState();

  const salaryTemplatesGet = useQuery({
    queryKey: ["salaryTemplates"],
    queryFn: async () => {
      await getSalaryTemplates();
      return true;
    },
  });

  const salaryTemplateDelete = useMutation({
    mutationFn: async (salaryTemplateProfile) => {
      await deleteSalaryTemplate(salaryTemplateProfile);
      await getSalaryTemplates();
    },
  });

  const getSalaryTemplates = async () => {
    const response = await axios.get(
      "http://127.0.0.1:3000/app/salaryTemplates",
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    setSalaryTemplates(response.data);
  };

  const deleteSalaryTemplate = async (salaryTemplateProfile) => {
    const response = await axios.delete(
      `http://127.0.0.1:3000/app/salaryTemplate/${salaryTemplateProfile}`,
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
  };

  if (salaryTemplatesGet.isError) {
    return (
      <div>
        <p>Error : {JSON.stringify(salaryTemplatesGet.error)}</p>
        <button
          onClick={() => {
            windows.location.reload();
          }}
        >
          Reload
        </button>
      </div>
    );
  }

  if (salaryTemplatesGet.isLoading) {
    return (
      <div>
        <p>Loading ...</p>
      </div>
    );
  }

  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>SALARY TEMPLATE LIST</p>
          <p>User : {validUser}</p>
        </div>
        <div>
          <NavLink to={`/home/salaryTemplates/add`}>
            Add Salary Template
          </NavLink>
        </div>
        <br />
        <table>
          <thead>
            <tr>
              <th>Profile</th>
              <th>Basics</th>
              <th>CTC</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {salaryTemplates?.map((salaryTemplate) => (
              <tr key={salaryTemplate._id}>
                <td>
                  <NavLink
                    key={`navlink${salaryTemplate.profile}`}
                    to={`/home/salaryTemplates/${salaryTemplate.profile}`}
                  >
                    {salaryTemplate.profile}
                  </NavLink>
                </td>
                <td>{salaryTemplate.basic}</td>
                <td>{salaryTemplate.ctc}</td>
                <td>
                  <button
                    onClick={() => {
                      salaryTemplateDelete.mutate(salaryTemplate.profile);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {salaryTemplateDelete.isLoading && <p>Loading...</p>}
        {salaryTemplateDelete.isError && (
          <p>Submit Failed. {JSON.stringify(salaryTemplateDelete.error)}</p>
        )}
        {salaryTemplateDelete.isSuccess && <p>Submitted Successfully</p>}
        <div>
          <br />
          <NavLink to={`/home`}>Home</NavLink>
        </div>
      </div>
    );
}

export default SalaryTemplateList;

import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import useAuth from "./customHook/useAuth";

function SalaryTemplateEditor() {
  console.log("Salary Template Editor Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const { profile } = useParams();

  const [basic, setBasic] = useState(0);
  const [ctc, setCTC] = useState(0);
  const [selectedSalaryComponents, setSelectedSalaryComponents] = useState([]);
  const [unselectedSalaryComponents, setUnselectedSalaryComponents] = useState(
    []
  );

  const salaryTemplateGet = useQuery({
    queryKey: ["salaryTemplate", profile],
    queryFn: async () => {
      await getSalaryTemplate();
      await getSalaryComponents();
      return true;
    },
  });

  // const salaryComponentNames = useQuery({
  //   queryKey: ["salaryComponentNames"],
  //   enabled: salaryTemplateGet?.data != null,
  //   queryFn: async () => {
  //     return await getSalaryComponentNames();
  //   },
  // });

  const salaryComponentSelect = useMutation({
    mutationFn: async (salaryComponentName) => {
      await moveFromUnselectedToSelected(salaryComponentName);
      await addCTC();
    },
  });

  const salaryComponentUnselect = useMutation({
    mutationFn: async (salaryComponent) => {
      await moveFromSelectedToUnselected(salaryComponent);
      await subtractCTC(salaryComponent);
    },
  });

  const salaryTemplatePut = useMutation({
    mutationFn: async () => {
      await putSalaryTemplate();
    },
  });

  const getSalaryTemplate = async () => {
    const response = await axios.get(
      `http://127.0.0.1:3000/app/salaryTemplate/${profile}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    setBasic(response.data[0].basic);
    setCTC(response.data[0].ctc);
    setSelectedSalaryComponents(response.data[0].salaryComponents);

    // return response.data[0];
  };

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

    // let tempSalaryComponentNames = [];
    // selectedSalaryComponents?.map((salaryComponent) => {
    //   tempSalaryComponentNames.push(salaryComponent.name);
    // });

    // let tempUnselectedSalaryComponent = [];
    // response.data.map((name) => {
    //   if (!tempSalaryComponentNames?.includes(name))
    //     tempUnselectedSalaryComponent.push(name);
    // });

    setUnselectedSalaryComponents(response.data);

    // return response.data;
  };

  const moveFromUnselectedToSelected = async (salaryComponentName) => {
    // const response = await axios.get(
    //   `http://127.0.0.1:3000/app/salaryComponent/${salaryComponentName}`,
    //   {
    //     withCredentials: true,
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //   }
    // );
    // console.log(response);
    // if (response.data.isValid === false) {
    //   setTimeout(() => {
    //     navigate("/logout");
    //   }, 0);
    // }
    // let tempSelectedSalaryComponents = selectedSalaryComponents;
    // tempSelectedSalaryComponents.push(response.data[0]);
    // let tempUnselectedSalaryComponents = unselectedSalaryComponents;
    // tempUnselectedSalaryComponents.splice(
    //   tempUnselectedSalaryComponents.indexOf(response.data[0].name),
    //   1
    // );
    // console.log(tempSelectedSalaryComponents);
    // console.log(tempUnselectedSalaryComponents);
    // setSelectedSalaryComponents(tempSelectedSalaryComponents);
    // setUnselectedSalaryComponents(tempUnselectedSalaryComponents);
  };

  const moveFromSelectedToUnselected = async (salaryComponent) => {
    let tempUnselectedSalaryComponents = unselectedSalaryComponents;
    tempUnselectedSalaryComponents.push(salaryComponent.name);

    let tempSelectedSalaryComponents = selectedSalaryComponents;
    tempSelectedSalaryComponents.splice(
      tempSelectedSalaryComponents.indexOf(salaryComponent),
      1
    );

    console.log(tempSelectedSalaryComponents);
    console.log(tempUnselectedSalaryComponents);

    setSelectedSalaryComponents(tempSelectedSalaryComponents);
    setUnselectedSalaryComponents(tempUnselectedSalaryComponents);
  };

  const addCTC = async () => {
    let tempCTC = ctc;
    let latestSalaryComponent =
      selectedSalaryComponents[selectedSalaryComponents.length - 1];
    if (latestSalaryComponent.calculationType === "absolute")
      tempCTC = tempCTC + latestSalaryComponent.amount;
    else if (latestSalaryComponent.calculationType === "percentage")
      tempCTC = tempCTC + (latestSalaryComponent.amount * basic) / 100;

    setCTC(tempCTC);
  };

  const subtractCTC = async (salaryComponent) => {
    let tempCTC = ctc;
    let latestSalaryComponent = salaryComponent;
    if (latestSalaryComponent.calculationType === "absolute")
      tempCTC = tempCTC - latestSalaryComponent.amount;
    else if (latestSalaryComponent.calculationType === "percentage")
      tempCTC = tempCTC - (latestSalaryComponent.amount * basic) / 100;

    setCTC(tempCTC);
  };

  const calculateCTC = async (basic) => {
    let tempCTC = Number(basic);

    selectedSalaryComponents.map((salaryComponent) => {
      if (salaryComponent.calculationType === "absolute")
        tempCTC = tempCTC + salaryComponent.amount;
      if (salaryComponent.calculationType === "percentage")
        tempCTC = tempCTC + (salaryComponent.amount * basic) / 100;
    });

    setCTC(tempCTC);
  };

  const putSalaryTemplate = async () => {
    const response = await axios.put(
      "http://127.0.0.1:3000/app/salaryTemplate",
      {
        profile: profile,
        basic: basic,
        ctc: ctc,
        salaryComponents: selectedSalaryComponents,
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
  };

  if (salaryTemplateGet.isError) {
    return (
      <div>
        <p>Data Fetch Failed : {JSON.stringify(salaryTemplateGet.error)}</p>
        <button
          onClick={() => {
            window.location.reload();
          }}
        >
          Reload
        </button>
      </div>
    );
  }

  if (salaryTemplateGet.isLoading) {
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
          <p>SALARY TEMPLATE EDITOR</p>
          <p>User : {validUser}</p>
        </div>
        {salaryTemplateGet?.data && (
          <div>
            <label htmlFor="profile">Profile </label>
            <input id="profile" defaultValue={profile} disabled />

            <label htmlFor="basic"> Basics {" ($ per month) "}</label>
            <input
              id="basic"
              value={basic}
              onChange={async (event) => {
                if (event.target.value < 0) return;
                setBasic(event.target.value);
                await calculateCTC(event.target.value);
              }}
            />

            <label htmlFor="ctc"> CTC </label>
            <input id="ctc" value={ctc} disabled />
          </div>
        )}
        <hr />
        <div>
          <label htmlFor="salaryComponentName">
            Available Salary Component Name{" "}
          </label>
          <select
            id="salaryComponentName"
            onChange={(event) => {
              if (event.target.value === "Select") return;
              console.log(event.target.value);
              salaryComponentSelect.mutate(event.target.value);
            }}
          >
            <option key="Select">Select</option>
            {salaryTemplateGet?.data &&
              unselectedSalaryComponents?.map((salaryComponent) => (
                <option
                  key={
                    salaryComponent.name +
                    salaryComponent.payType +
                    salaryComponent.calculationType +
                    salaryComponent.amount
                  }
                >
                  {salaryComponent.name}, {salaryComponent.payType},{" "}
                  {salaryComponent.calculationType}, {salaryComponent.amount}
                </option>
              ))}
          </select>
          <br />
          {salaryComponentSelect.isLoading && (
            <p>Salary Component Loading...</p>
          )}
          {salaryComponentSelect.isError && (
            <p>Error : {JSON.stringify(salaryComponentSelect.error.message)}</p>
          )}
        </div>
        <div>
          <label htmlFor="selected-components">
            Selected Salary Components
          </label>
          <table id="selected-components">
            <thead>
              <tr>
                <th>Name</th>
                <th>Pay Type</th>
                <th>Calculation Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {selectedSalaryComponents?.map((salaryComponent) => (
                <tr key={salaryComponent._id}>
                  <td>{salaryComponent.name}</td>
                  <td>{salaryComponent.payType}</td>
                  <td>{salaryComponent.calculationType}</td>
                  <td>{salaryComponent.amount}</td>
                  <td>
                    <button
                      onClick={() => {
                        salaryComponentUnselect.mutate(salaryComponent);
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <hr />
        <div>
          <button
            onClick={() => {
              salaryTemplatePut.mutate();
            }}
          >
            Submit
          </button>
        </div>
        {salaryTemplatePut.isLoading && <p>Loading...</p>}
        {salaryTemplatePut.isError && (
          <p>
            Submit Failed. Error :{" "}
            {JSON.stringify(salaryTemplatePut.error.message)}
          </p>
        )}
        {salaryTemplatePut.isSuccess && <p>Submitted Successfully</p>}
        <div>
          <br />
          <NavLink to={"/home/salaryTemplates"}>Salary Template List</NavLink>
        </div>
      </div>
    );
}

export default SalaryTemplateEditor;

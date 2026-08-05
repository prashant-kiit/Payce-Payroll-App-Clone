import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function SalaryTemplateAdder() {
  console.log("Salary Template Adder Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const [profile, setProfile] = useState("");
  const [basic, setBasic] = useState(0);
  const [ctc, setCTC] = useState(0);
  const [selectedSalaryComponents, setSelectedSalaryComponents] = useState([]);
  const [unselectedSalaryComponents, setUnselectedSalaryComponents] = useState(
    []
  );

  const salaryComponentNames = useQuery({
    queryKey: ["salaryComponentNames"],
    queryFn: async () => {
      await getSalaryComponentNames();
      return true;
    },
  });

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

  const salaryTemplatePost = useMutation({
    mutationFn: async () => {
      await postSalaryTemplate();
    },
  });

  const getSalaryComponentNames = async () => {
    const response = await axios.get(
      "http://127.0.0.1:3000/app/salaryComponentNames",
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response);

    setUnselectedSalaryComponents(response.data);
  };

  const moveFromUnselectedToSelected = async (salaryComponentName) => {
    const response = await axios.get(
      `http://127.0.0.1:3000/app/salaryComponent/${salaryComponentName}`,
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

    let tempSelectedSalaryComponents = selectedSalaryComponents;
    tempSelectedSalaryComponents.push(response.data[0]);

    let tempUnselectedSalaryComponents = unselectedSalaryComponents;
    tempUnselectedSalaryComponents.splice(
      tempUnselectedSalaryComponents.indexOf(response.data[0].name),
      1
    );

    console.log(tempSelectedSalaryComponents);
    console.log(tempUnselectedSalaryComponents);

    setSelectedSalaryComponents(tempSelectedSalaryComponents);
    setUnselectedSalaryComponents(tempUnselectedSalaryComponents);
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

  const postSalaryTemplate = async () => {
    const response = await axios.post(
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

  if (salaryComponentNames.isError) {
    return (
      <div>
        <p>
          Data Fetch Failed. Error :{" "}
          {JSON.stringify(salaryComponentNames.error)}
        </p>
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

  if (salaryComponentNames.isLoading) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  }

  // after salaryComponentNames successfully loaded
  if (isLoggedIn)
    return (
      <div>
        <div>
          <h2>Payroll App</h2>
          <p>ADD SALARY TEMPLATE</p>
          <p>User : {validUser}</p>
        </div>
        <div>
          <label htmlFor="profile">Profile </label>
          <input
            id="profile"
            type="text"
            placeholder="profile"
            value={profile}
            onChange={(event) => {
              setProfile(event.target.value);
            }}
          />{" "}
          <label htmlFor="basic">Basic {" ($ per month) "}</label>
          <input
            id="basic"
            type="number"
            placeholder="basic"
            value={basic}
            onChange={async (event) => {
              if (event.target.value < 0) return;
              setBasic(event.target.value);
              await calculateCTC(event.target.value);
            }}
          />{" "}
          <label htmlFor="basic">CTC </label>
          <input
            id="ctc"
            type="number"
            placeholder="ctc"
            value={ctc}
            disabled
          />
        </div>
        <hr />
        <div>
          <label htmlFor="salaryComponentName">
            Available Salary Component Name{" "}
          </label>
          <select
            id="salaryComponentName"
            onChange={(event) => {
              if (event.target.value === "Select") return;
              salaryComponentSelect.mutate(event.target.value);
            }}
          >
            <option key="Select">Select</option>
            {salaryComponentNames?.data &&
              unselectedSalaryComponents?.map((salaryComponentName) => (
                <option key={salaryComponentName}>{salaryComponentName}</option>
              ))}
          </select>
          <br />
          {salaryComponentSelect.isLoading && (
            <p>Salary Component Loading...</p>
          )}
          {salaryComponentSelect.isError && (
            <p>Error : {JSON.stringify(salaryComponentSelect.error)}</p>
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
              if (profile === "") alert("Profile must be filled");
              salaryTemplatePost.mutate();
            }}
          >
            Submit
          </button>
        </div>
        {salaryTemplatePost.isLoading && <p>Loading...</p>}
        {salaryTemplatePost.isError && (
          <p>Submit Failed. Error : {salaryTemplatePost.error}</p>
        )}
        {salaryTemplatePost.isSuccess && <p>Submitted Successfully</p>}
        <div>
          <br />
          <NavLink to={"/home/salaryTemplates"}>Salary Template List</NavLink>
        </div>
      </div>
    );
}

export default SalaryTemplateAdder;

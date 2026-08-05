import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./customHook/useAuth";

function Organization() {
  console.log("Organization Running");

  const { isLoggedIn, validUser } = useAuth();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [dialCode, setDialCode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [industrys, setIndustrys] = useState([]);
  const [locations, setLocations] = useState([]);
  const [dialcodes, setDialCodes] = useState([]);
  const [lock, setLock] = useState(true);

  const organizationGet = useQuery({
    queryKey: ["organization"],
    queryFn: async () => {
      await getIndustrys();
      await getLocations();
      await getDailCodes();
      await getStoredOrganization();
      return true;
    },
  });

  const organizationPost = useMutation({
    mutationFn: async () => {
      await postOrganization();
    },
  });

  const getIndustrys = async () => {
    const response = await axios.get("http://127.0.0.1:3000/app/industrys", {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });

    console.log(response);

    setIndustrys(response.data);
  };

  const getLocations = async () => {
    const response = await axios.get("http://127.0.0.1:3000/app/locations", {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });

    console.log(response);

    setLocations(response.data);
  };

  const getDailCodes = async () => {
    const response = await axios.get("http://127.0.0.1:3000/app/dialcodes", {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });

    console.log(response);

    setDialCodes(response.data);
  };

  const getStoredOrganization = async () => {
    const response = await axios.get("http://127.0.0.1:3000/app/organization", {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });

    console.log(response);

    setName(response.data[0].name);
    setIndustry(response.data[0].industry);
    setLocation(response.data[0].location);
    setAddress(response.data[0].address);
    setDialCode(response.data[0].dialCode);
    setPhone(response.data[0].phone);
    setEmail(response.data[0].email);
    setDescription(response.data[0].description);
  };

  const postOrganization = async () => {
    const response = await axios.post(
      "http://127.0.0.1:3000/app/organization",
      {
        name: name,
        industry: industry,
        location: location,
        address: address,
        dialCode: dialCode,
        phone: phone,
        email: email,
        description: description,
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

  if (organizationGet.isError) {
    return (
      <div>
        <p>Data Fetch Failed. {JSON.stringify(organizationGet.error)}</p>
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

  if (organizationGet.isLoading) {
    return (
      <div>
        <p>Loading...</p>;
      </div>
    );
  }

  if (isLoggedIn)
    return (
      <div>
        <h2>Payroll App</h2>
        <p>ORGANIZATION PROFILE</p>
        <p>User : {validUser}</p>
        <div>
          <label name="name">Name</label>{" "}
          <input
            type="text"
            name="name"
            placeholder="name"
            value={name}
            disabled={lock}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
          <br />
          <label name="industry">Industry</label>{" "}
          <select
            name="industry"
            value={industry}
            disabled={lock}
            onChange={(e) => {
              setIndustry(e.target.value);
            }}
          >
            {industrys.map((industry) => (
              <option key={industry.id} value={industry.name}>
                {industry.name}
              </option>
            ))}
          </select>
          <br />
          <label name="location">Location</label>{" "}
          <select
            name="location"
            value={location}
            disabled={lock}
            onChange={(e) => {
              setLocation(e.target.value);
            }}
          >
            {locations.map((location) => (
              <option key={location.id} value={location.name}>
                {location.name}
              </option>
            ))}
          </select>
          <br />
          <label name="address">Address</label>{" "}
          <input
            type="text"
            name="address"
            placeholder="address"
            value={address}
            disabled={lock}
            onChange={(e) => {
              setAddress(e.target.value);
            }}
          />
          <br />
          <label name="dialcode">Dial Code</label>{" "}
          <select
            name="dialcode"
            value={dialCode}
            disabled={lock}
            onChange={(e) => {
              setDialCode(e.target.value);
            }}
          >
            {dialcodes.map((dialcode) => (
              <option key={dialcode.country} value={dialcode.dialCode}>
                {dialcode.dialCode}
              </option>
            ))}
          </select>
          <br />
          <label name="phone">Phone</label>{" "}
          <input
            type="text"
            name="phone"
            placeholder="phone"
            value={phone}
            disabled={lock}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
          />
          <br />
          <label name="email">Email</label>{" "}
          <input
            type="text"
            name="email"
            placeholder="email"
            value={email}
            disabled={lock}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <br />
          <label name="description">Description</label>{" "}
          <input
            type="text"
            name="description"
            placeholder="description"
            value={description}
            disabled={lock}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
          />
          <br />
          <button
            type="submit"
            name="submit-button"
            onClick={() => {
              if (lock) {
                organizationPost.mutate();
              } else {
                alert("Save before Submitting");
              }
            }}
          >
            Submit
          </button>{" "}
          <button
            type="submit"
            name="edit/save-button"
            onClick={() => {
              setLock(!lock);
            }}
          >
            {lock ? "Edit" : "Save"}
          </button>
          {organizationPost.isLoading && <p>Loading...</p>}
          {organizationPost.isError && (
            <p>Submit Error. {JSON.stringify(organizationPost.error)}</p>
          )}
          {organizationPost.isSuccess && <p>Submitted Successfully</p>}
        </div>
        <div>
          <br />
          <NavLink to={"/home"}>Home</NavLink>
        </div>
      </div>
    );
}

export default Organization;

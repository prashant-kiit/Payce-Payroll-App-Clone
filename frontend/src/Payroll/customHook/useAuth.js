import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function useAuth(isLogin = false) {
  console.log("Authorizor Running");

  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [validUser, setValidUser] = useState("");

  useQuery({
    queryKey: ["authorizor"],
    queryFn: async () => {
      const response = await axios.get("http://127.0.0.1:3000/app/authorizor", {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log(response);

      setIsLoggedIn(response.data.isValid);
      setValidUser(response.data.validUser);

      // for login page in validated state
      if (isLogin && response.data.isValid) {
        setTimeout(() => {
          navigate("/home");
        }, 0);
      }

      // for other page in non-validated state
      if (!isLogin && !response.data.isValid) {
        setTimeout(() => {
          navigate("/logout");
        }, 0);
      }

      return true;
    },
  });

  console.log({
    isLoggedIn: isLoggedIn,
    validUser: validUser,
  });

  return {
    isLoggedIn: isLoggedIn,
    setIsLoggedIn: (isLoggedIn) => {
      setIsLoggedIn(isLoggedIn);
    },
    validUser: validUser,
    setValidUser: (validUser) => {
      setValidUser(validUser);
    },
  };
}

export default useAuth;

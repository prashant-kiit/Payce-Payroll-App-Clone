import { useEffect, useState } from "react";
import LoginContext from "./LoginContext";

function LoginContextProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    console.log(localStorage.getItem("isLoggedIn"));
    const isLoggedInValue = localStorage.getItem("isLoggedIn");
    return isLoggedInValue !== null ? JSON.parse(isLoggedInValue) : false;
  });

  useEffect(() => {
    console.log("isLoggedIn");
    console.log(isLoggedIn);
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  return (
    <LoginContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {children}
    </LoginContext.Provider>
  );
}

export default LoginContextProvider;

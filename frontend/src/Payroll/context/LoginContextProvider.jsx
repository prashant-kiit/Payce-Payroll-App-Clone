import { useEffect, useState } from "react";
import LoginContext from "./LoginContext";

function LoginContextProvider({ children }) {
  const [verifiedUser, setVerifiedUser] = useState(() => {
    const verifiedUserValue = localStorage.getItem("payroll-loggedin-uid");
    return verifiedUserValue !== null ? JSON.parse(verifiedUserValue) : "";
  });

  useEffect(() => {
    localStorage.setItem("payroll-loggedin-uid", JSON.stringify(verifiedUser));
  }, [verifiedUser]);

  return (
    <LoginContext.Provider value={{ verifiedUser, setVerifiedUser }}>
      {children}
    </LoginContext.Provider>
  );
}

export default LoginContextProvider;

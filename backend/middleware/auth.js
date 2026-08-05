import encrypt from "../service/encrypt.js";

const auth = async (req, res, next) => {
  console.log("Auth Middleware");

  console.log(req.cookies);

  const validUser = req.cookies["payroll-valid-user"];
  const tokenInRequest = req.cookies["payroll-token"];

  console.log(validUser);
  console.log(tokenInRequest);

  if (!tokenInRequest || !validUser) {
    res.status(200).send({ validUser: "", isValid: false });
    return;
  }

  const tokenCalculated = await encrypt(JSON.parse(validUser));

  if (!tokenCalculated === tokenInRequest) {
    res.status(200).send({ validUser: "", isValid: false });
    return;
  }

  console.log("VALIDATED (Middleware)");

  next();
};

export default auth;

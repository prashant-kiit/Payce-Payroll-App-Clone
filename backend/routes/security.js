import { Router } from "express";
import encrypt from "../service/encrypt.js";
import User from "../models/user.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const user = new User({
      empId: req.body.empId,
      name: req.body.name,
      username: req.body.username,
      password: req.body.password,
      role: req.body.role,
    });

    await user.save();

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");
    if (error.code === 11000 || error.code === 11001) {
      res.statusMessage =
        "User Profile is not Unique. " +
        JSON.stringify(error.keyValue) +
        " is not unique";
    }
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/authorizor", async (req, res) => {
  try {
    console.log("Authorizor");
    console.log(req.cookies);
    const validUser = req.cookies["payroll-valid-user"];
    const tokenInRequest = req.cookies["payroll-token"];

    if (!tokenInRequest || !validUser) {
      res.status(200).send({ validUser: "", isValid: false });
      return;
    }

    const tokenCalculated = await encrypt(JSON.parse(validUser));

    if (!tokenCalculated === tokenInRequest)
      throw new Error("Invalid Credential");

    console.log("VALIDATED");
    res
      .status(200)
      .send({ validUser: JSON.parse(validUser).name, isValid: true });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.post("/login", async (req, res) => {
  try {
    let user = await User.find({
      username: req.body.username,
      password: req.body.password,
    });

    if (user.length === 0) {
      throw new Error("Invalid Credentials");
    }

    delete user[0].password;

    const verifiedUser = {
      empId: user[0].empId,
      name: user[0].name,
    };

    user = null;

    res.cookie("payroll-valid-user", JSON.stringify(verifiedUser), {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    const token = await encrypt(verifiedUser);

    res.cookie("payroll-token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    res.status(200).send({ isVerified: true });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.clearCookie("payroll-token");
    res.clearCookie("payroll-valid-user");
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/logout", async (req, res) => {
  try {
    res.cookie("payroll-valid-user", "", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    res.cookie("payroll-token", "", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    res.status(200).send({ isVerified: false });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.clearCookie("payroll-token");
    res.clearCookie("payroll-valid-user");
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

export default router;

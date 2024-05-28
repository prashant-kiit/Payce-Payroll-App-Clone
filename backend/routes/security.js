import { Router } from "express";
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

router.post("/login", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { username: req.body.username, password: req.body.password },
      {
        isLogin: req.body.isLogin,
      },
      { new: true }
    );

    console.log(user);
    if (user.length === 0) {
      throw new Error("Invalid Credentials");
    }

    res.status(200).send({ isLogin: user.isLogin });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

// router.get("/loginStatus/:username", async (req, res) => {
//   try {
//     const user = await User.find({ username: req.params.username });

//     console.log(user);

//     res.status(200).send({ isLogin: user[0].isLogin });
//   } catch (error) {
//     console.log("Server-Error");
//     console.log(error);
//     res.status(500).send({ data: "Get Failure : " + error });
//   }
// });

router.post("/loginStatus/:username", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      {
        username: req.params.username,
      },
      {
        isLogin: req.body.isLogin,
      },
      { new: true }
    );

    console.log(user);

    res.status(200).send({ isLogin: user.isLogin });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

export default router;

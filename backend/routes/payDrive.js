import { Router } from "express";
import { exec } from "child_process";
import { promisify } from "util";
import PayDrive from "../models/payDrive.js";
import PayDriveHistory from "../models/payDriveHistory.js";

const router = Router();

router.get("/payDrive", async (req, res) => {
  try {
    const payDrive = await PayDrive.find();

    res.status(200).send(payDrive);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.post("/payDrive", async (req, res) => {
  try {
    await PayDrive.deleteMany({});

    const payDrive = new PayDrive({
      totalPayment: req.body.totalPayment,
      totalEmployee: req.body.totalEmployee,
      payDay: req.body.payDay,
      paid: req.body.paid,
    });

    await payDrive.save();

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Post Failure : " + error });
  }
});

router.post("/payDriveScheduler", (req, res) => {
  try {
    const execAsync = promisify(exec);

    execAsync(req.body.cmd);

    res.status(200).send({
      data: "Scheduler executor submitted successfully",
    });
  } catch (error) {
    console.log("Server-error");
    console.log(error);
    res.status(200).send({ data: "Post Failure. Error: " + error });
  }
});

router.get("/payDriveHistory", async (req, res) => {
  try {
    const payDriveHistory = await PayDriveHistory.find();

    res.status(200).send(payDriveHistory);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

export default router;

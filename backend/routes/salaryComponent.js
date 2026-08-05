import { Router } from "express";
import SalaryComponent from "../models/salaryComponent.js";
const router = Router();

router.post("/salaryComponent", async (req, res) => {
  try {
    const salaryComponent = new SalaryComponent({
      name: req.body.name,
      payType: req.body.payType,
      calculationType: req.body.calculationType,
      amount: req.body.amount,
    });

    await salaryComponent.save();

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");

    if (error.code === 11000 || error.code === 11001) {
      res.statusMessage = "Salary Component Name is not Unique";
    }
    console.log(error);

    res.status(500).send({ data: "Post Failure : " + error });
  }
});

router.get("/salaryComponents", async (req, res) => {
  try {
    const salaryComponents = await SalaryComponent.find();

    res.status(200).send(salaryComponents);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/salaryComponentNames", async (req, res) => {
  try {
    const salaryComponents = await SalaryComponent.find();

    let salaryComponentNames = [];

    salaryComponents.map((salaryComponent) => {
      salaryComponentNames.push(salaryComponent.name);
    });

    res.status(200).send(salaryComponentNames);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/salaryComponent/:name", async (req, res) => {
  try {
    const salaryComponent = await SalaryComponent.find({
      name: req.params.name,
    });

    res.status(200).send(salaryComponent);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.put("/salaryComponent", async (req, res) => {
  try {
    await SalaryComponent.findOneAndUpdate(
      { name: req.body.name },
      {
        payType: req.body.payType,
        calculationType: req.body.calculationType,
        amount: req.body.amount,
      },
      { new: true }
    );

    res.status(200).send({ data: "Put Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Put Failure : " + error });
  }
});

router.delete("/salaryComponent/:name", async (req, res) => {
  try {
    await SalaryComponent.findOneAndDelete({
      name: req.params.name,
    });

    res.status(200).send({ data: "Delete Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Delete Failure : " + error });
  }
});

export default router;

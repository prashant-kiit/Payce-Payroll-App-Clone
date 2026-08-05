import { Router } from "express";
import SalaryTemplate from "../models/salaryTemplate.js";

const router = Router();

router.post("/salaryTemplate", async (req, res) => {
  try {
    const salaryTemplate = new SalaryTemplate({
      profile: req.body.profile,
      basic: req.body.basic,
      ctc: req.body.ctc,
      salaryComponents: req.body.salaryComponents,
    });

    await salaryTemplate.save();

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");

    if (error.code === 11000 || error.code === 11001) {
      res.statusMessage = "Salary Template is not Unique";
    }
    console.log(error);

    res.status(500).send({ data: "Post Failure : " + error });
  }
});

router.get("/salaryTemplates", async (req, res) => {
  try {
    const salaryTemplates = await SalaryTemplate.find();

    res.status(200).send(salaryTemplates);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/salaryTemplateProfiles", async (req, res) => {
  try {
    const salaryTemplates = await SalaryTemplate.find();

    let salaryTemplateProfiles = [];

    salaryTemplates.map((salaryTemplate) => {
      salaryTemplateProfiles.push(salaryTemplate.profile);
    });

    res.status(200).send(salaryTemplateProfiles);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.delete("/salaryTemplate/:profile", async (req, res) => {
  try {
    await SalaryTemplate.findOneAndDelete({
      profile: req.params.profile,
    });

    res.status(200).send({ data: "Delete Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Delete Failure : " + error });
  }
});

router.get("/salaryTemplate/:profile", async (req, res) => {
  try {
    const salaryTemplate = await SalaryTemplate.find({
      profile: req.params.profile,
    });

    res.status(200).send(salaryTemplate);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.put("/salaryTemplate", async (req, res) => {
  try {
    await SalaryTemplate.findOneAndUpdate(
      { profile: req.body.profile },
      {
        basic: req.body.basic,
        ctc: req.body.ctc,
        salaryComponents: req.body.salaryComponents,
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

export default router;

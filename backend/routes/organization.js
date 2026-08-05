import { Router } from "express";
import Organization from "../models/organization.js";

const router = Router();

router.post("/organization", async (req, res) => {
  try {
    const organization = new Organization({
      name: req.body.name,
      industry: req.body.industry,
      location: req.body.location,
      address: req.body.address,
      dialCode: req.body.dialCode,
      phone: req.body.phone,
      email: req.body.email,
      description: req.body.description,
    });

    await Organization.deleteMany({});

    await organization.save();

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Post Failure : " + error });
  }
});

router.get("/organization", async (req, res) => {
  try {
    const organization = await Organization.find();

    if (!organization.length === 1) {
      throw new Error("Collection has Duplicate data or No data");
    }

    res.status(200).send(organization);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

export default router;

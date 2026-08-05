import { Router } from "express";
const router = Router();

router.post("/smsSender", async (req, res) => {
  try {
    const dialCode = req.body.dialCode;
    const phone = req.body.phone;
    const otp = Math.floor(100000 + Math.random() * 900000);

    const response = await client.messages.create({
      from: "+13344328364",
      to: `${dialCode}${phone}`, // custom recipent phone no
      body: `This login verification message. Your OTP is ${otp}.`, // custom organization name
    });

    // console.log(response);

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Post Failure : " + error });
  }
});

export default router;

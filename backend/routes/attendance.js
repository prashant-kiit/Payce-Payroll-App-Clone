import { Router } from "express";
import Attendance from "../models/attendance.js";

const router = Router();

let attendancePerMonthCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

router.put("/attendance", async (req, res) => {
  try {
    const attendance = new Attendance({
      empId: req.body.empId,
      submissionDateAndTime: req.body.submissionDateAndTime,
      attendanceDates: req.body.attendanceDates,
    });

    await attendance.save();
    res.status(200).send({ data: "Put Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Put Failure : " + error });
  }
});

router.get("/attendance/:empId", async (req, res) => {
  try {
    console.log(req.params.empId);
    const attendanceOfEmpId = await Attendance.find({
      empId: req.params.empId,
    });
    
    let data = {};
    for (let i = 0; i < attendanceOfEmpId.length; i++) {
      Object.assign(data, attendanceOfEmpId[i].attendanceDates);
    }

    res.status(200).send(data);
  } catch (error) {
    console.log("Server-Error");
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

export default router;

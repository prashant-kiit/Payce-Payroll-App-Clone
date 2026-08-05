import { Router } from "express";
import Industry from "../models/industry.js";
import Location from "../models/location.js";
import DialCode from "../models/dialcode.js";
import Designation from "../models/designation.js";
import Department from "../models/department.js";
import Qualification from "../models/education.js";
import Employee from "../models/employee.js";
import PayDrive from "../models/payDrive.js";
import getFilterEmployeeCriteria from "../service/employeeFilter.js";

const router = Router();

router.get("/industrys", async (req, res) => {
  try {
    const industrys = await Industry.find();

    res.status(200).send(industrys);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/locations", async (req, res) => {
  try {
    const locations = await Location.find();

    res.status(200).send(locations);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/dialcodes", async (req, res) => {
  try {
    const dialcodes = await DialCode.find();

    res.status(200).send(dialcodes);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/qualifications", async (req, res) => {
  try {
    const educations = await Qualification.find();

    res.status(200).send(educations);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/designations", async (req, res) => {
  try {
    const designations = await Designation.find();

    res.status(200).send(designations);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/departments", async (req, res) => {
  try {
    const departments = await Department.find();

    res.status(200).send(departments);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.post("/employee", async (req, res) => {
  try {
    const employee = new Employee({
      empId: req.body.empId,
      name: req.body.name,
      education: req.body.education,
      designation: req.body.designation,
      paySlip: req.body.paySlip,
      doj: req.body.doj,
      location: req.body.location,
      department: req.body.department,
      dialCode: req.body.dialCode,
      phone: req.body.phone,
      email: req.body.email,
      ctc: req.body.ctc,
      selected: req.body.selected,
    });

    await employee.save();

    await PayDrive.findOneAndUpdate(
      {},
      {
        $inc: {
          totalPayment: req.body.ctc,
          totalEmployee: 1,
        },
      },
      { new: true }
    );

    res.status(200).send({ data: "Post Successful" });
  } catch (error) {
    console.log("Server-Error");

    if (error.code === 11000 || error.code === 11001) {
      res.statusMessage =
        "Employee Profile is not Unique. Atleast any one of Emp Id, Phone, Email needs to be changed";
    }
    console.log(error);

    res.status(500).send({ data: "Post Failure : " + error });
  }
});

router.get("/employees", async (req, res) => {
  try {
    const filterCriteria = getFilterEmployeeCriteria(req.query);

    const employees = await Employee.find(filterCriteria);

    console.log(employees);

    res.status(200).send(employees);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.get("/employee/:empId", async (req, res) => {
  try {
    const employee = await Employee.find({
      empId: req.params.empId,
    });

    res.status(200).send(employee);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Get Failure : " + error });
  }
});

router.put("/employee/:empId", async (req, res) => {
  try {
    const employeeOld = await Employee.find({
      empId: req.params.empId,
    });

    const employeeNew = await Employee.findOneAndUpdate(
      { empId: req.params.empId },
      {
        name: req.body.name,
        education: req.body.education,
        designation: req.body.designation,
        paySlip: req.body.paySlip,
        doj: req.body.doj,
        location: req.body.location,
        department: req.body.department,
        dialCode: req.body.dialCode,
        phone: req.body.phone,
        email: req.body.email,
        ctc: req.body.ctc,
        selected: req.body.selected,
      },
      { new: true }
    );

    if (employeeNew.selected) {
      await PayDrive.findOneAndUpdate(
        {},
        {
          $inc: {
            totalPayment: employeeNew.ctc - employeeOld[0].ctc,
          },
        },
        { new: true }
      );
    }

    res.status(200).send({ data: "Put Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Put Failure : " + error });
  }
});

router.put("/employee/selected/:empId", async (req, res) => {
  try {
    await Employee.findOneAndUpdate(
      { empId: req.params.empId },
      {
        paySlip: req.body.paySlip,
        ctc: req.body.ctc,
        selected: req.body.selected,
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

router.delete("/employee/:empId", async (req, res) => {
  try {
    const employeeDeleted = await Employee.findOneAndDelete({
      empId: req.params.empId,
    });

    if (employeeDeleted.selected) {
      await PayDrive.findOneAndUpdate(
        {},
        {
          $inc: {
            totalPayment: -employeeDeleted.ctc,
            totalEmployee: -1,
          },
        },
        { new: true }
      );
    }

    res.status(200).send({ data: "Delete Successful" });
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    res.status(500).send({ data: "Delete Failure : " + error });
  }
});

export default router;

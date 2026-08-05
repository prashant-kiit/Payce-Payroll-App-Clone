import { connect, disconnect } from "mongoose";
import axios from "axios";
import scheduler from "node-schedule";
import PayDrive from "../models/payDrive.js";
import PayDriveHistory from "../models/payDriveHistory.js";

const uri =
  "mongodb+srv://prashantsingh090798:REDACTEDXXXXXXXX@payroll-app-cluster.clhjsqy.mongodb.net/?retryWrites=true&w=majority&appName=Payroll-App-Cluster";

async function startPaySlipGeneration(payTime) {
  const response = await axios.get(
    `http://127.0.0.1:3000/app/paySlip?payTime=${payTime}`,
    {
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    }
  );

  console.log({
    status: response.status,
    data: response.data,
  });

  return response.status;
}

async function schedulePaySlip() {
  const payDrive = await PayDrive.find();

  const [year, month, day] = payDrive[0].payDay.split("-");

  const payTime = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    16,
    46,
    0
  );

  scheduler.scheduleJob(payTime, async () => {
    try {
      const status = await startPaySlipGeneration(payDrive[0].payDay);

      if (!status === 200) return new Error("Pay Slip Generation failed");

      const payDriveUpdated = await PayDrive.findOneAndUpdate(
        { payDay: payDrive[0].payDay },
        {
          paid: true,
        },
        { new: true }
      );

      const lastPayDrive = new PayDriveHistory({
        totalPayment: payDriveUpdated.totalPayment,
        totalEmployee: payDriveUpdated.totalEmployee,
        payDay: payDriveUpdated.payDay,
        paid: payDriveUpdated.paid,
      });

      await lastPayDrive.save();

      process.exit(0);
    } catch (error) {
      console.log("Generator-Error");
      console.log(error);
      process.exit(1);
    }
  });
}

async function init() {
  try {
    await connect(uri);
    console.log("Database connected successfully");
    await schedulePaySlip();
    console.log("Pay Slip Generation Scheduled");
  } catch (error) {
    console.log("Client-Error");
    console.log(error);
  }
}

await init();

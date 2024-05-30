import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import organization from "./routes/organization.js";
import salaryComponent from "./routes/salaryComponent.js";
import salaryTemplate from "./routes/salaryTemplate.js";
import employee from "./routes/employee.js";
import payDrive from "./routes/payDrive.js";
import paySlipGenerator from "./middleware/paySlipGenerator.js";
import dbconnect from "./database.js";
import security from "./routes/security.js";

const server = express();
server.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
server.use(express.json());
server.use(cookieParser());

server.use("/app", security);
server.use("/app", organization);
server.use("/app", salaryComponent);
server.use("/app", salaryTemplate);
server.use("/app", employee);
server.use("/app", payDrive);
server.use("/app", paySlipGenerator);

const hostname = "127.0.0.1";
const port = 3000;

await dbconnect();

server.listen(port, hostname, () => {
  try {
    console.log(`Web Server running at http://${hostname}:${port}/app`);
  } catch (error) {
    console.log("Server-Error");
    console.log(error);
    process.exit(1);
  }
});

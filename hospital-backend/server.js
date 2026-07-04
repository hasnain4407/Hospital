import express from "express";
import dotenv from "dotenv";
import Connection from "./db/conn.js";
import patientRouter from "./routes/PatientRoutes.js";
import doctorRouter from "./routes/DoctorRoutes.js";
import appointmentRouter from "./routes/AppointmentRoutes.js";
import roomRouter from "./routes/RoomRoutes.js";
import billRouter from "./routes/BillRoutes.js";
import authRouter from "./routes/AuthRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json());
app.use(cookieParser());

app.use("/api/patient", patientRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/appointment", appointmentRouter);
app.use("/api/room", roomRouter);
app.use("/api/bill", billRouter);
app.use("/api/auth", authRouter);

Connection()

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`listening on port ${port}`);
})
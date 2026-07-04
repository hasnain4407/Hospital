import express from "express";
import { 
  createAppointmentController,deleteAppointmentController,getAllAppointmentsController,getAppointmentController,updateAppointmentController,getMyAppointmentsController   
} from "../controllers/appointmentcontroller.js";

import { isAuthenticated } from "../middleware/Auth.js";

const appointmentRouter = express.Router();

appointmentRouter.post("/create-appointment", isAuthenticated, createAppointmentController);
appointmentRouter.get("/get-all-appointments", isAuthenticated, getAllAppointmentsController);
appointmentRouter.get("/get-appointment/:id", isAuthenticated, getAppointmentController);
appointmentRouter.put("/update-appointment/:id", isAuthenticated, updateAppointmentController);
appointmentRouter.delete("/delete-appointment/:id", isAuthenticated, deleteAppointmentController);

appointmentRouter.get("/my-appointments", isAuthenticated, getMyAppointmentsController);

export default appointmentRouter;
import express from "express";
import { createDoctorController, deleteDoctorController, getAllDoctorsController, getDoctorController, updateDoctorController } from "../controllers/doctorController.js";
import { isAuthenticated,isAdmin } from "../middleware/Auth.js";
const doctorRouter=express.Router();

doctorRouter.post("/create-doctor",isAuthenticated,isAdmin,createDoctorController);
doctorRouter.get("/get-all-doctors",isAuthenticated,getAllDoctorsController);
doctorRouter.get("/get-doctor/:id",isAuthenticated,getDoctorController);
doctorRouter.put("/update-doctor/:id",isAuthenticated,updateDoctorController)
doctorRouter.delete("/delete-doctor/:id",isAuthenticated,isAdmin,deleteDoctorController)

export default doctorRouter
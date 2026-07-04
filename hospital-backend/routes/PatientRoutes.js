import express from "express";
import { createPatientController,getAllPatientsController,getPatientController,updatePatientController,deletePatientController } from "../controllers/patientController.js";
import { isAuthenticated,isAdmin } from "../middleware/Auth.js";
const patientRouter=express.Router();

patientRouter.post("/create-patient",isAuthenticated, createPatientController);
patientRouter.get("/get-all-patients",isAuthenticated,getAllPatientsController);
patientRouter.get("/get-patient/:id",isAuthenticated,getPatientController);
patientRouter.put("/update-patient/:id",isAuthenticated,updatePatientController)
patientRouter.delete("/delete-patient/:id",isAuthenticated,isAdmin,deletePatientController)

export default patientRouter

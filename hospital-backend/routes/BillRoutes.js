import express from "express";
import { createBillController, deleteBillController, getAllBillsController, getBillController, updateBillController } from "../controllers/billController.js";
import { isAuthenticated,isAdmin } from "../middleware/Auth.js";
const billRouter=express.Router();

billRouter.post("/create-bill",isAuthenticated,isAdmin,createBillController);
billRouter.get("/get-all-bills",isAuthenticated,getAllBillsController);
billRouter.get("/get-bill/:id",isAuthenticated,getBillController);
billRouter.put("/update-bill/:id",isAuthenticated,isAdmin,updateBillController)
billRouter.delete("/delete-bill/:id",isAuthenticated,isAdmin,deleteBillController)

export default billRouter;
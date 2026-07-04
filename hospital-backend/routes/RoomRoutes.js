import express from "express";
import { createRoomController, deleteRoomController, getAllRoomController, getRoomController, updateRoomController } from "../controllers/roomcontroller.js";
import { isAuthenticated,isAdmin } from "../middleware/Auth.js";

const roomRouter=express.Router();

roomRouter.post("/create-room",isAuthenticated,isAdmin,createRoomController);
roomRouter.get("/get-all-rooms",isAuthenticated,getAllRoomController);
roomRouter.get("/get-room/:id",isAuthenticated,getRoomController);
roomRouter.put("/update-room/:id",isAuthenticated,isAdmin,updateRoomController);
roomRouter.delete("/delete-room/:id",isAuthenticated,isAdmin,deleteRoomController);

export default roomRouter;
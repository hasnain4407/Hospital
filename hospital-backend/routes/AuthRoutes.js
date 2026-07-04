import express from "express";
import { loginController, registerController, logoutController, getMeController, resetPasswordController,updatePasswordController, resetPasswordRequestController,updateProfileController} from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/Auth.js";
const authRouter  = express.Router();

authRouter.post("/register",registerController);
authRouter.post("/login",loginController);
authRouter.post("/logout",logoutController);
authRouter.get('/me',isAuthenticated,getMeController);
authRouter.post("/forget-password", resetPasswordRequestController);
authRouter.post("/reset-password/:token", resetPasswordController);
authRouter.put("/update-password", isAuthenticated, updatePasswordController);
authRouter.put("/update-profile", isAuthenticated, updateProfileController);

export default authRouter;
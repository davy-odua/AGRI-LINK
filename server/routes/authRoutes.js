import express from "express"
import { login, logout, register, sendVerifyOtp } from "../controllers/authController.js";
import userAuth from "../middlewares/userAuth.js";

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/send-verify-email', userAuth, sendVerifyOtp);

export default authRouter;
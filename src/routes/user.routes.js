import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { googleAuthUser, registerUser, loginUser, logoutUser, changeCurrentPassword, forgotPassword, refreshAccessToken} from "../controllers/user.controller.js";

let router=Router()

router.route("/google").post(googleAuthUser)

router.route("/register").post(registerUser)

router.route("/login").post(loginUser)

router.route("/logout").post(logoutUser, verifyJWT)

router.route("/refresh-token").post(refreshAccessToken)

router.route("/change-password").post(verifyJWT, changeCurrentPassword)

router.route("/forgot-password").post(forgotPassword)


export default router
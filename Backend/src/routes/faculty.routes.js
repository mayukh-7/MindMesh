import { Router } from "express";
import { bookRoom, cancelBooking, changeCurrentPassword, loginFaculty, logoutFaculty, refreshAccessToken, registerFaculty, uploadNote } from "../controllers/faculty.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
import { verifyJWTFaculty } from "../middlewares/AuthFaculty.middleware.js";
const router = Router()

router.route("/register").post(registerFaculty)
router.route("/login").post(loginFaculty)

//secured routes
router.route("/logout").post(verifyJWTFaculty,logoutFaculty)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/change-password").post(verifyJWTFaculty,changeCurrentPassword)
router.route("/uploadnotes").post(verifyJWTFaculty,upload.single("file"),uploadNote)
router.route("/book-room").post(verifyJWTFaculty,bookRoom)
router.route("/cancelbooking").post(verifyJWTFaculty,cancelBooking)


export default router;

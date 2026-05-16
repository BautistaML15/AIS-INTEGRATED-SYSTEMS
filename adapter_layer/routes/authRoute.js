import * as AuthController from "../controllers/authController.js";
import express from "express";

const authRoutes = express.Router();

authRoutes.post('/register', AuthController.registerStudent);

authRoutes.get("/profile/:id", AuthController.getStudentProfile);

export default authRoutes;
import express from "express"
import { createStudent, deleteStudent, getStudent, getStudentById, updateStudent } from "../authController/studentAuth.js";

const router = express.Router();

//create
router.post("/create",createStudent)
router.get("/getall", getStudent )

router.get("/get/:id", getStudentById )

router.put("/update/:id", updateStudent)
router.delete("/delete/:id", deleteStudent)

export default router;
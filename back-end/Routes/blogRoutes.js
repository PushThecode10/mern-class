import express from "express";


import { createBlog, deleteBlog, getAllBlogs, getSingleBlog, updateBlog } from "../authController/blogAuth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/createBlog", upload.single("image"), createBlog);
router.get("/getallblogs", getAllBlogs);
router.get("/get/:id", getSingleBlog);
router.put("/update/:id", upload.single("image"), updateBlog);
router.delete("/delete/:id", deleteBlog);

export default router;

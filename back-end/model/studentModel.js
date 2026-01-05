import mongoose from "mongoose";

const studentModel = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  rollNO: {
    type: Number,
    required: true,
    unique: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female", "Others"],
  },
  Class: {
    type: String,
    required: true,
  },
});

const MyStudent = mongoose.model("MyStudent", studentModel);
export default MyStudent;

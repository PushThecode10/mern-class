import MyStudent from "../model/studentModel.js";

export const createStudent = async (req, res) => {
  try {
    const { firstName, lastName, rollNO, gender, Class } = req.body;

    // Validation
    if (!firstName || !lastName || !rollNO || !gender || !Class) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if rollNO already exists
    const existingStudent = await MyStudent.findOne({ rollNO });
    if (existingStudent) {
      return res.status(400).json({ message: "Roll number already exists" });
    }

    const student = await MyStudent.create({
      firstName,
      lastName,
      rollNO: Number(rollNO), // Ensure it's a number
      gender,
      Class,
    });

    console.log("Student created:", student); // Debug log

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      student,
    });
  } catch (error) {
    console.error("Error creating student:", error); // Debug log
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: "Roll number already exists" 
      });
    }
    
    res.status(500).json({ 
      message: "Error creating student",
      error: error.message 
    });
  }
};

export const getStudent = async (req, res) => {
  try {
    const student = await MyStudent.find();
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await MyStudent.findById(req.params.id);
    if (!student) {
      return res.json({ message: "student not found " });
    }
    res.json(student);
  } catch (error) {
    res.json(error.message);
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student = await MyStudent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "student update", student });
  } catch (error) {
    res.json(error.message);
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await MyStudent.findByIdAndDelete(id);
    if (!student) {
      return res.json({ message: "student not found" });
    }

    res.json("student delete: ", student);
  } catch (error) {
    res.json({ error: error.message });
  }
};

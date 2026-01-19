import { useState } from "react";
import axios from "axios";

const Contect = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    rollNO: "",
    gender: "",
    Class: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.rollNO ||
      !formData.gender ||
      !formData.Class
    ) {
      setError("All fields are required");
      return;
    }

    try {
      const payload = {
        ...formData,
        rollNO: Number(formData.rollNO),
      };

      const res = await axios.post(
        "https://mern-class-o0iz.onrender.com/api/student/create",
        payload,
        { withCredentials: true }
      );

      alert(res.data.message);

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        rollNO: "",
        gender: "",
        Class: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Error creating student");
    }
  };

  return (
    <div className="mt-60">
      <h2>Create Student</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="number"
            name="rollNO"
            placeholder="Roll Number"
            value={formData.rollNO}
            onChange={handleChange}
          />
        </div>

        <div>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div>
          <input
            type="text"
            name="Class"
            placeholder="Class"
            value={formData.Class}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Create Student</button>
      </form>
    </div>
  );
};

export default Contect;

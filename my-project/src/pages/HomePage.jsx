import { useState } from "react";
import axios from "axios";

const HomePage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("image", image);

    try {
      await axios.post("https://mern-class-o0iz.onrender.com/api/blogs/createBlog", formData);

      alert("Blog created successfully!");

      setTitle("");
      setDescription("");
      setCategory("");
      setImage(null);
    } catch (error) {
      alert("Error creating blog");
    }
  };

  return (
    <form onSubmit={submitHandler} encType="multipart/form-data" className="mt-60">
      <h2>Create Blog</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        required
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Description"
        value={description}
        required
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Category"
        value={category}
        required
        onChange={(e) => setCategory(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        required
        onChange={(e) => setImage(e.target.files[0])}
      />

      <br /><br />

      <button type="submit">Create Blog</button>
    </form>
  );
};

export default HomePage;

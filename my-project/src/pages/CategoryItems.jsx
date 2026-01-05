import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CategoryItems = () => {
  const { category } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/filter.php",
        { params: { c: category } }
      );
      setData(res.data.meals || []); // save meals array
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Add [category] so it refetches when URL changes
  useEffect(() => {
    console.log("URL category:", category);  // log current category
    fetchData();
  }, [category]);

  console.log("Data length:", data.length);  // log number of meals

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data || data.length === 0) return <div>No items found</div>;

  return (
    <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {data.map((meal) => (
        <div
          key={meal.idMeal}
          className="bg-white p-4 rounded-xl shadow-md"
        >
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-lg w-full h-40 object-cover"
          />
          <h3 className="mt-3 font-semibold">{meal.strMeal}</h3>
        </div>
      ))}
    </div>
  );
};

export default CategoryItems;

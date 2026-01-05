import React, { useEffect, useState } from 'react'
import axios from 'axios';
import CategoryCard from '../component/CategoryCard';

const About = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://www.themealdb.com/api/json/v1/1/categories.php");
      setData(res.data.categories);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

useEffect(()=>{
  fetchData();
}, [])

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 ">
      {data.map((items) => (
        <CategoryCard
          key={items.idCategory}
          label={items.strCategory}
          description={items.strCategoryDescription}
          image={items.strCategoryThumb}
        />
      ))}
    </div>
  );
};

export default About;

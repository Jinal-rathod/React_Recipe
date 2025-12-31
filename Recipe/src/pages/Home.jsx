// src/pages/Home.jsx
import { useState } from "react";
import RecipeCard from "../components/RecipeCard";

export default function Home({ setPage, setSelectedMeal }) {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMeals = async () => {
    if (!search) return;

    setLoading(true);
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );
    const data = await res.json();
    setMeals(data.meals || []);
    setLoading(false);
  };

  return (
    <div className="container my-5">
      {/* Search */}
      <h1 className="text-center fw-bold fs-1 mb-5">
        Recipe Finder
      </h1>

      <div className="d-flex mb-4">
        <input
          type="text"
          className="form-control form-control-lg me-4 shadow mb-3 bg-body rounded"
          placeholder="Search"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-primary btn-lg mb-3" onClick={fetchMeals}>
          Search
        </button>
      </div>
      <p className="text-center fw-medium fs-3">Find your next delicious meal!</p>

      {loading && <div className="text-center">Loading...</div>}

      {/* Cards */}
      <div className="row">
        {meals.map((meal) => (
          <div className="col-md-3 mb-4" key={meal.idMeal}>
            <RecipeCard
              meal={meal}
              setPage={setPage}
              setSelectedMeal={setSelectedMeal}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

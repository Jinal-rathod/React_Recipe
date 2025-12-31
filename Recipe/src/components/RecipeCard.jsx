// src/components/RecipeCard.jsx
export default function RecipeCard({ meal, setPage, setSelectedMeal }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={meal.strMealThumb}
        className="card-img-top"
        alt={meal.strMeal}
      />

      <div className="card-body">
        <h5 className="card-title">{meal.strMeal}</h5>
        <p className="card-text text-muted">
          {meal.strCategory}
        </p>
      </div>

      <div className="card-footer bg-white border-0">
        <button
          className="btn btn-outline-primary w-100"
          onClick={() => {
            setSelectedMeal(meal);
            setPage("details");
          }}
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}

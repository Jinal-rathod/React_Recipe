// src/pages/RecipeDetails.jsx
export default function RecipeDetails({ meal, setPage }) {
  if (!meal) return null;

  return (
    <div className="container my-5 shadow mb-3 bg-body rounded p-5">
      <div className="d-flex justify-content-evenly">
        <img
          src={meal.strMealThumb}
          className="img-fluid rounded mb-4"
          width={500}
        />

        <div>
          <h2 className="fs-1">{meal.strMeal}</h2>
          <p className="text-muted mb-4">{meal.strCategory}</p>
          <h4 className="fs-3">Ingredients</h4>
          <ul>
            {Array.from({ length: 20 }).map((_, i) => {
              const ing = meal[`strIngredient${i + 1}`];
              const meas = meal[`strMeasure${i + 1}`];
              return ing ? (
                <li key={i}>
                  {ing} – {meas}
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </div>

      <h4 className="fs-3 mb-4 mt-3">Instructions</h4>
      <p>{meal.strInstructions}</p>

      <button
        className="btn mt-5 bg-primary text-white d-block"
        style={{ width: 1200 }}
        onClick={() => setPage("home")}
      >
        ← Back
      </button>
    </div>
  );
}

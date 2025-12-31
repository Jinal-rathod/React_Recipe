// src/pages/SavedRecipes.jsx
export default function SavedRecipes({ setPage }) {
  return (
    <div className="container my-5">
      <button
        className="btn mt-5 bg-primary text-white d-block"
        style={{ width: 1200 }}
        onClick={() => setPage("home")}
      >
        ← Back
      </button>

      <h2>Saved Recipes</h2>
      <p className="text-muted">Feature coming soon.</p>
    </div>
  );
}

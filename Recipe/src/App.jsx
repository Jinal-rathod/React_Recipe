import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import SavedRecipes from "./pages/SavedRecipes";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedMeal, setSelectedMeal] = useState(null);

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "home" && (
        <Home setPage={setPage} setSelectedMeal={setSelectedMeal} />
      )}

      {page === "details" && (
        <RecipeDetails meal={selectedMeal} setPage={setPage} />
      )}

      {page === "saved" && <SavedRecipes setPage={setPage} />}
    </>
  );
}

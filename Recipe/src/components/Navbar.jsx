// src/components/Navbar.jsx
export default function Navbar({ setPage }) {
  return (
    <div className="container">
      <nav className="navbar navbar-light bg-white shadow-sm px-4">
        <span
          className="navbar-brand fw-bold fs-4"
          style={{ cursor: "pointer" }}
          onClick={() => setPage("home")}
        >
          🍽 Recipe Finder
        </span>

        <div>
          <button
            className="btn me-2 text-success fw-bold"
            onClick={() => setPage("home")}
          >
            Home
          </button>
          <button className="btn fw-bold" onClick={() => setPage("saved")}>
            Saved Recipes
          </button>
        </div>
      </nav>
    </div>
  );
}

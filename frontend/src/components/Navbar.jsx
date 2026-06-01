import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isLoggedIn =
    !!localStorage.getItem("token");

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#f4f4f4",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h2>Task Manager</h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
        }}
      >
        {!isLoggedIn ? (
          <>
            <Link to="/">Login</Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">
              Dashboard
            </Link>

            <button
              onClick={logout}
              style={{
                cursor: "pointer",
                padding: "6px 12px",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
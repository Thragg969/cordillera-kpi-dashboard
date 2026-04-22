import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const [view, setView] = useState("login");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setView("dashboard");
    } else {
      setView("login");
    }

    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setView("login");
  };

  if (loading) {
    return <div style={{ padding: "2rem" }}>Cargando...</div>;
  }

  return (
    <div>
      {view === "login" && (
        <Login
          onLogin={() => setView("dashboard")}
          goRegister={() => setView("register")}
        />
      )}

      {view === "register" && (
        <Register
          onRegister={() => setView("login")}
        />
      )}

      {view === "dashboard" && (
        <Dashboard onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
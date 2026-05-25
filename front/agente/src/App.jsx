import { useState, useEffect } from "react";
import Login from "./components/Login";
import Chat from "./components/Chat";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  return !user ? (
    <Login onLoginSuccess={handleLoginSuccess} />
  ) : (
    <Chat user={user} onLogout={handleLogout} />
  );
}


export default App;
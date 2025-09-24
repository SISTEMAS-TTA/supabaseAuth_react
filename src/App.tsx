import { Route, Routes, useNavigate } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "../src/pages/NotFound";
import { useEffect } from "react";
import { supabase } from "./supabase/client";

function App() {
  const navigate = useNavigate();
  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/login");
      } else {
        navigate("/");
      }
    });
  }, []);

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;

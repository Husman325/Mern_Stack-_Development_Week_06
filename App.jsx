import { useState } from "react";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div>
      {showLogin ? <Login /> : <Signup />}

      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
        }}
      >
        <button
          onClick={() => setShowLogin(!showLogin)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: "#333",
            color: "white",
          }}
        >
          {showLogin ? "Go to Signup" : "Go to Login"}
        </button>
      </div>
    </div>
  );
}

export default App;
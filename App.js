import React, { useState } from 'react';
import Signup from './components/signup'; // lowercase
import Login from './components/login';   // lowercase
import './style.css';                     // make sure this exists in src

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div
      className="app-container"
      style={{
        backgroundImage: "url('/langlink_image.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div className="form-overlay">
        <h1>LangLink – Vocabulary Builder</h1>

        {showLogin ? <Login /> : <Signup />}

        <p style={{ marginTop: '15px' }}>
          {showLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            className="link-button"
            onClick={() => setShowLogin(!showLogin)}
          >
            {showLogin ? "Signup" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;

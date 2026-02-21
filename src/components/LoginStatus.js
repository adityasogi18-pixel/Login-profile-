import React, { useState } from "react";

function LoginStatus() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="loginBox">

      <h2>
        {isLoggedIn ? "Welcome, User" : "Please Login"}
      </h2>

      {isLoggedIn && <p>You are logged in!</p>}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

    </div>
  );
}

export default LoginStatus;
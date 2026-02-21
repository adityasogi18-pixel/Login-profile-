import React from "react";
import Header from "./components/Header";
import ProfileDetails from "./components/ProfileDetails";
import Footer from "./components/Footer";
import LoginStatus from "./components/LoginStatus";
import "./App.css";

function App() {

  const user = {
    name: "Aditya",
    email: "aditya@email.com",
    department: "Computer Engineering"
  };

  return (
    <div className="container">
      <Header />

      <ProfileDetails
        name={user.name}
        email={user.email}
        department={user.department}
      />

      <LoginStatus />

      <Footer />
    </div>
  );
}

export default App;
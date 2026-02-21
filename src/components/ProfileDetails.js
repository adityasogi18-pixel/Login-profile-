import React from "react";

function ProfileDetails(props) {
  return (
    <div className="profile">
      <h2>User Details</h2>
      <p>Name: {props.name}</p>
      <p>Email: {props.email}</p>
      <p>Department: {props.department}</p>
    </div>
  );
}

export default ProfileDetails;
import React, { useState } from "react";

function UserCard({ user }) {
  const [show, setShow] = useState(false);

  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "8px",
        padding: "15px",
        margin: "10px",
        width: "220px",
        textAlign: "left",
      }}
    >
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Company: {user.company.name}</p>

      <button
        onClick={() => setShow(!show)}
        style={{
          background: "#007bff",
          color: "white",
          border: "none",
          padding: "6px 10px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {show ? "Hide Details" : "View Details"}
      </button>

      {show && (
        <div style={{ marginTop: "10px" }}>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
          <p>
            Address: {user.address.street}, {user.address.city}
          </p>
        </div>
      )}
    </div>
  );
}

export default UserCard;

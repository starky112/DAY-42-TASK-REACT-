import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function BackToUsers() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h2>User Detail Page</h2>
      <p>User ID: {id}</p>

      <button onClick={() => navigate("/users")}>
        Back to Users
      </button>
    </div>
  );
}
import React from "react";
import { Link } from "react-router-dom";

export default function Users2() {
  const users = [1, 2, 3, 4, 5];

  return (
    <div>
      <h2>Users2 Page</h2>

      <ul>
        {users.map((id) => (
          <li key={id}>
            <Link to={`/users/${id}`}>
              Go to User {id}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
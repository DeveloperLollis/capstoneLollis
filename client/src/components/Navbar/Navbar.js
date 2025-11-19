import React from 'react'
import { NavLink } from "react-router-dom"

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/login">Login</NavLink>
        </li>
        <li>
          <NavLink to="/vacation">Vacation</NavLink>
        </li>
        <li>
          <NavLink to="/list">List</NavLink>
        </li>
        <li>
          <NavLink to="/pendingList">Pending List</NavLink>
        </li>

      </ul>
    </nav>
  );
}

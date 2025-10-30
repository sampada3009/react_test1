
import React from "react";
function Header() {
  return (
    <div>
      <h1 style={{ textAlign: "center", color: "blue" }}>Welcome to My Website</h1>
      <p style={{ textAlign: "center" }}>This is the header section.</p>
    </div>
  );
}

export function Footer() {
  return (
    <div>
      <h3 style={{ textAlign: "center", color: "green" }}>© 2025 All Rights Reserved</h3>
      <p style={{ textAlign: "center" }}>Thank you for visiting!</p>
    </div>
  );
}

export default Header;

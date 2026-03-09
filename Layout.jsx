import React from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function Layout({ children }) {
  return (
    <div>
      <Header title="My React App" />

      {children}

      <Footer text="© 2026 My Website" />
    </div>
  );
}

export default Layout;
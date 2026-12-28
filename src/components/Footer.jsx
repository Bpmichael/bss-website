import React from "react";

export default function Footer() {
  return (
    <section className="footer">
      <div className="container">
        © {new Date().getFullYear()} Bright Student Bridge (BSB). All rights
        reserved.
      </div>
    </section>
  );
}

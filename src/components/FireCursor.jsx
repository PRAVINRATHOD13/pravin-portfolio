
import React, { useEffect } from "react";

function FireCursor() {
  useEffect(() => {
    // Create Custom Cursor
    const cursor = document.createElement("div");
    cursor.className = "energy-cursor";
    document.body.appendChild(cursor);

    // Move Cursor
    const moveCursor = (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    };

    // Click Shockwave Effect
    const clickEffect = (event) => {
      const shock = document.createElement("div");

      shock.className = "cursor-shock";
      shock.style.left = `${event.clientX}px`;
      shock.style.top = `${event.clientY}px`;

      document.body.appendChild(shock);

      setTimeout(() => {
        shock.remove();
      }, 600);
    };

    // Event Listeners
    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("click", clickEffect);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("click", clickEffect);

      cursor.remove();

      document
        .querySelectorAll(".cursor-shock")
        .forEach((shock) => shock.remove());
    };
  }, []);

  return null;
}

export default FireCursor;

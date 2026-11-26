
import React from "react";

function Thunder() {
  return (
    <div className="thunder-container" aria-hidden="true">

      {/* Lightning Effects */}
      <div className="lightning lightning-one"></div>
      <div className="lightning lightning-two"></div>
      <div className="lightning lightning-three"></div>

      {/* Thunder Glow */}
      <div className="thunder-glow"></div>

    </div>
  );
}

export default Thunder;

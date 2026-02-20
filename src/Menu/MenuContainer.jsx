import { MenuNavigation } from "./MenuNavigation";
import { useState } from "react";

export function MenuContainer() {
  const [selectedSection, setSelectedSection] = useState("coldRolls");

  return (
    <div className="menu-container">
      <MenuNavigation />
    </div>
  );
}

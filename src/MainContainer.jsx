import { useState } from "react";

export function MainContainer() {
  const [selectedTab, setSelectedTab] = useState("cold");

  function tabHandler(name) {
    setSelectedTab(name);
  }

  return (
    <>
      <MenuTabs tabHandler={tabHandler} />
      <MenuSection selectedTab={selectedTab} />
    </>
  );
}

function MenuTabs({ tabHandler }) {
  return (
    <div className="header">
      <Tabs name="cold" tabHandler={tabHandler} />
      <Tabs name="hot" tabHandler={tabHandler} />
      <Tabs name="other" tabHandler={tabHandler} />
    </div>
  );
}

function Tabs({ name, tabHandler }) {
  return (
    <button className="tab" onClick={() => tabHandler(name)}>
      {name}
    </button>
  );
}

function DishCard({ name }) {
  return <div className="card">{name}</div>;
}

function ColdRollSection() {
  return (
    <div className="roll-section">
      <DishCard name="kioto" />
      <DishCard name="samurai" />
      <DishCard name="filadelphia" />
    </div>
  );
}

function HotRollSection() {
  return (
    <div className="roll-section">
      <DishCard name="felix" />
      <DishCard name="hot" />
      <DishCard name="hotest" />
    </div>
  );
}

function MenuSection({ selectedTab }) {
  const sections = {
    cold: ColdRollSection,
    hot: HotRollSection,
  };

  const RollSection = sections[selectedTab];

  return <RollSection />;
}

import React, { useState } from "react";

const TabMenu = () => {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Events", "Campaigns", "HeartBridge Officials"];

  return (
    <div className="w-[1200px] border-b mt-16 font-serif ml-[130px]">
      <div className="flex justify-center space-x-8">
        {tabs.map((tab) => (
          <div
            key={tab}
            className={`relative pb-2 cursor-pointer ${
              activeTab === tab ? "font-semibold text-black" : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute left-0 bottom-0 h-[2px] w-full bg-black"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TabMenu;

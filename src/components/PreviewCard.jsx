import React from "react";
import { categoryColorMap } from "../utilities/ColorMap";

function PreviewCard({ title, items = [], className }) {
  return (
    <div className={` p-4 rounded-2xl shadow-sm ${className} `}>
      <h3 className="text-lg  font-semibold mb-4">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="border-b text-sm border-b-gray-200 pb-2 p-2 flex justify-between items-center"
          >
            <span>{item.name}</span>
            {item.category && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColorMap[item.category.name]}`}>
                {item.category.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PreviewCard;

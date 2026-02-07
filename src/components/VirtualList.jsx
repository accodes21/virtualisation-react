"use client";
import { useState } from "react";
const itemHeight = 35; // Adjustable global variable
const windowHeight = 500; // Adjustable global variable
const overscan = 20; // Number of extra items to render before the visible range

export const VirtualizedList = ({ numberOfItems }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const startIndex = Math.max(Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    numberOfItems,
    Math.floor((scrollTop + windowHeight) / itemHeight) + overscan,
  );

  const generateItems = () => {
    const items = [];
    for (let i = startIndex; i < endIndex; i++) {
      items?.push(<ListItem key={i} index={i} />);
    }
    return items;
  };

  return (
    <ul
      className="overflow-y-scroll w-full h-[500px] border-2 border-black relative custom-scrollbar"
      style={{ height: `${windowHeight}px` }}
      onScroll={(e) => {
        setScrollTop(e.currentTarget.scrollTop);
      }}
    >
      <div style={{ height: `${numberOfItems * itemHeight}px` }}>
        {generateItems()}
      </div>
    </ul>
  );
};

const ListItem = ({ index }) => {
  return (
    <li
      style={{
        height: `${itemHeight}px`,
        top: `${itemHeight * index}px`,
        backgroundColor: index % 2 === 0 ? "#000" : "#222",
      }}
      className="text-center absolute w-full"
    >
      List Item Index - {index}
    </li>
  );
};

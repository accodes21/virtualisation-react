"use client";
import { useState } from "react";
const itemHeight = 35; // Adjustable global variable
const windowHeight = 500; // Adjustable global variable
const overscan = 20; // Number of extra items to render before the visible range

export const OptimizedVirtualizedList = ({ numberOfItems }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  let renderedNodesCount = Math.floor(windowHeight / itemHeight) + 2 * overscan;
  renderedNodesCount = Math.min(numberOfItems - startIndex, renderedNodesCount);

  const generateItems = () => {
    const items = [];
    for (let i = 0; i < renderedNodesCount; i++) {
      const index = i + startIndex;
      items.push(<ListItem key={index} index={index} />);
    }
    return items;
  };

  return (
    <ul
      className="overflow-y-scroll w-full border-2 border-black custom-scrollbar"
      style={{ height: `${windowHeight}px` }}
      onScroll={(e) => {
        setScrollTop(e.currentTarget.scrollTop);
      }}
    >
      <div style={{ height: `${numberOfItems * itemHeight}px` }}>
        <div style={{ transform: `translateY(${startIndex * itemHeight}px)` }}>
          {generateItems()}
        </div>
      </div>
    </ul>
  );
};

const ListItem = ({ index }) => {
  return (
    <li
      style={{
        height: `${itemHeight}px`,
        backgroundColor: index % 2 === 0 ? "#000" : "#222",
      }}
      className="text-center w-full"
    >
      List Item Index - {index}
    </li>
  );
};

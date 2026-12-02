"use client";
import React, { useState } from "react";

const date = ["Dec 1", "Dec 2", "Dec 3", "Dec 4", "Dec 5"];

export const DateAndLocation = () => {
  const [category, setCategory] = useState(date[0]);
  const handleClick = () => {};

  return (
    <div>
          <div className="flex justify-between">
              <div className="flex gap-3.5">
                   <div className="h-8 w-8 rounded-full text-xs bg-primary/10 flex justify-center items-center">01</div>
                    <p className="text-xl font-semibold">Pick your Moment</p>
              </div>
       
              <div>
                    <p className="text-xs">Asia/Ulaanbaatar</p>
              </div>

      </div>

      <div className="flex flex-wrap gap-3">
        {date.map((item) => (
          <button type="button" id={item} onClick={handleClick} key={item} className={`rounded-full border px-4 py-2 ${category === item ? "bg-black text-white" : "bg-white text-black"}`}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

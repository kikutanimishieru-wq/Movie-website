"use client"
import React, { useState } from "react";

const hall = ["All Hall", "Hall A", "Hall B", "Hall C", "Hall D", "Hall E"];

export const HallFilter = () => {
  const [category, setCategory] = useState(hall[0]);
    const handleClick = () => { 
   
    };
    

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-wrap gap-3">
        {hall.map((item) => (
            
         
        
            <button
                type="button"
                id={item}
                onClick={handleClick}
                key={item}
                className={`rounded-full border px-4 py-2 ${category === item ? "bg-black text-white" : "bg-white text-black"}`}>
            {item}
        </button>
            

        ))}
      </div>
    </div>
  );
};

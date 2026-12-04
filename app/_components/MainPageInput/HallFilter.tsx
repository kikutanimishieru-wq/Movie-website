const hall = ["All Hall", "Hall A", "Hall B", "Hall C", "Hall D", "Hall E"];


type HallfilterProps={
  selectedCategory: string,
  onCategoryChange: (item:string)=> void
}


export const HallFilter = ({ selectedCategory, onCategoryChange }: HallfilterProps) => {


    

  return (
    <div>
      <div className="flex flex-wrap gap-3 max-w-7xl mx-auto">
        {hall.map((item) => (
            
         
        
            <button
            type="button"
             key={item}
              id={item}
             onClick={() => onCategoryChange(item)}
               
                className={`rounded-full border px-4 py-2 ${selectedCategory === item ? "bg-black text-white" : "bg-white text-black"}`}>
            {item}
        </button>
            

        ))}
      </div>
    </div>
  );
};


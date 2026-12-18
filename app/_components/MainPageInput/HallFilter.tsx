const hall = ["All Hall", "Hall A", "Hall B", "Hall C", "Hall D", "Hall E"];


type HallfilterProps={
  selectedCategory: string,
  onCategoryChange: (item:string)=> void
}


export const HallFilter = ({ selectedCategory, onCategoryChange }: HallfilterProps) => {


    

  return (
    <div>
      <div className="my-8 flex flex-wrap items-center gap-2 px-5 md:px-8">
        {hall.map((item) => (
            
         
        
            <button
            type="button"
             key={item}
              id={item}
             onClick={() => onCategoryChange(item)}
               
                className={`rounded-2xl border px-2.5 py-1.5 text-xs font-medium ${selectedCategory === item ? "border-transparent bg-black text-white dark:bg-neutral-200 dark:text-black" : "border-stone-300 dark:border-neutral-600"}`}>
            {item}
        </button>
            

        ))}
      </div>
    </div>
  );
};


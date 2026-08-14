import React, { useState } from "react";
import { CategoryItems } from "../static/data";
import "../App.css";

function CatogroyBar(){
  const[actives,setActives]=useState("All");
  return(
    <div className="md:ml-56 flex overflow-x-auto noscrollbar gap-3 whitespace-nowrap p-3 bg-yt-black  ">
      {
        CategoryItems.map((items,index)=>(
          <button key={index} className={`cursor-pointer px-4 py-2  rounded-lg flex-shrink-0 ${
            actives===items ?"bg-white text-black":"bg-zinc-800 text-white hover:bg-zinc-700" }`} onClick={()=>setActives(items)}>
              {items}

          </button>
        ))
      }

    </div>
  );
};
export default CatogroyBar;
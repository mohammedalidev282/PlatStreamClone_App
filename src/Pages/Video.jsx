import React from "react";
// import logo2 from "../assets/amigose.png";

function Video({thumbnail,duration,name,channel,views,uploadTime,description,logo}){
  //thumbinailUrl create
  
  const thumbnailUrl = `https://i.ytimg.com/vi/${thumbnail}/hqdefault.jpg`;
  return(
    <div className="w-full">
      {/*thmbnail*/}
      <div className="relative overflow-hidden rounded-xl">
        <img src={thumbnailUrl}
        alt={name}
        className="w-full aspect-video object-cover">
        </img>
        {/* durtation*/}
        <span className="absolute bottom-2 right-2 bg-black  text-sm px-1.5 text-white py-1 rounded ">
          {duration}
        </span>
      </div>
      {/* details*/}
      <div className="flex gap-3 mt-2">
        {/* channel logo*/}
        <div className=" w-9 h-9 bg-gray-100 rounded-full  flex items-center justify-center flex-shrink-0">
          <img src={logo} className="w-full rounded-full"></img>
        </div>
        {/* right side content*/}
        <div className="min-w-0">
          {/* description*/}
          <h3 className="text-gray-800 font-bold line-clamp-2">
            {description}
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            {channel}
          </p>
          <p>
            {views} views. {uploadTime}
          </p>
        </div>

        

      </div>

    </div>
  )



}
export default Video

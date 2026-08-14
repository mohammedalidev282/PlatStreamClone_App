import React, { useState } from 'react'
import { sidebarItems } from '../static/data.jsx'
import "../App.css"

//state
  const SideBar = () => {
     const[active,setActive]=useState("Home");
  return (
    //resopnsiveness add
    <div className='hidden md:block yt-scrollbar  w-56  bg-yt-black h-[calc(100vh-56px)]  fixed top-14 left-0 text-yt-white p-3 overflow-y-scroll'>
      {/* top 1 side bar items */}
      <div className='mb-4'>
        {
          sidebarItems.Top.map((item,index)=>{
            return(
              <div key={index} className={`items-center  h-10 flex justify-start px-3 rounded-xl cursor-pointer hover:bg-yt-light-black my-1 ${item.name ===active ? "bg-yt-light-black":"bg-yt-black"}`} onClick={()=>setActive(item.name)}>
                <span className='mr-5'>{item.icon}</span>
                <p className='text-sm p-1 font-medium'>{item.name}</p>
              </div>
            )
          })
        }

      </div>
      <hr className='text-yt-light-black my-2'></hr>
      {/* top 1 side bar items */}
      {/* Middle 2 side bar items */}
      <div className='mb-4'>
        {
          sidebarItems.Middle.map((item,index)=>{
            return(
              <div key={index} className={`items-center  h-10 flex justify-start px-3 rounded-xl cursor-pointer hover:bg-yt-light-black my-1 ${item.name ===active ? "bg-yt-light-black":"bg-yt-black"}`} onClick={()=>setActive(item.name)}>
                <span className='mr-5'>{item.icon}</span>
                <p className='text-sm p-1 font-medium'>{item.name}</p>
              </div>
            )
          })
        }

      </div>
      <hr className='text-yt-light-black my-2'></hr>
      <h2 className='px-3 pt-1'>Explore</h2>
      {/* Middle 2 side bar items */}

      {/* Expolre 3 side bar items */}
      <div className='mb-4'>
        {
          sidebarItems.Expolore.map((item,index)=>{
            return(
              <div key={index} className={`items-center  h-10 flex justify-start px-3 rounded-xl cursor-pointer hover:bg-yt-light-black my-1 ${item.name ===active ? "bg-yt-light-black":"bg-yt-black"}`} onClick={()=>setActive(item.name)}>
                <span className='mr-5'>{item.icon}</span>
                <p className='text-sm p-1 font-medium'>{item.name}</p>
              </div>
            )
          })
        }

      </div>
      <hr className='text-yt-light-black my-2'></hr>

      {/* Explore 3 side bar items */}
    </div>
  )
}

export default SideBar

import React from "react";
import {MdMic} from "react-icons/md";
import { HiOutlineBars3, HiMagnifyingGlass } from "react-icons/hi2";
import {BiVideoPlus} from "react-icons/bi";
import {FaRegBell} from "react-icons/fa";
import {Link} from "react-router-dom";
import logo from "../assets/yt-logo-2.png";


function NavBar({user,handleGoogleLogin,handleLogut}){
  return(
    
    <div className="bg-yt-black h-14 flex items-center pl-4 pr-5 justify-between fixed w-full z-10 ">
      {/* this 3bar and yt log div */}
      <div className="flex  items-center">

        <div className="text-yt-white p-2 w-10 text-2xl text-center hover:bg-yt-light-black rounded-full cursor-pointer"><HiOutlineBars3/></div>
        <div className="py-5 w-28 pr-3">
          <Link to='/'>
          <img src={logo} alt="" className="object-contain w-36 h-auto ml-1 " />
          </Link>

        </div>

      </div>
      {/* this 3bar and yt log div */}
      {/*  serch box*/}
      <div className="flex items-center  justify-center  w-[660px]  mr-auto ml-32">

        <div className="flex items-center w-full bg-yt-black border border-yt-light-black rounded-l-full h-10 px-4 focus-within:border-blue-500">

          <input type="text" placeholder="Search" 
          className="w-full bg-transparent text-yt-white placeholder-gray-400 focus:outline-none text-sm"></input>

        </div>
        <button 
        type="button"
        aria-label="Search"
        className="flex items-center h-10 px-6 bg-yt-light border border-yt-light-black rounded-r-full hover:bg-neutral-800 text-yt-white cursor-pointer">
          <HiMagnifyingGlass/>
        </button>
        <div className="text-yt-white bg-yt-light-black items-center flex justify-center rounded-full ml-3 w-10 h-10 p-2 hover:bg-yt-light-black cursor-pointer ">
          <MdMic className="text-center" size={23}/>
        </div>
      </div>
      {/* serach box */}
      {/* some icon  */}
      <div className="flex items-center justify-center">
        <div className="flex flex-row items-center">
          <div className="mr-2 p-2 w-10 hover:bg-yt-light-black rounded-full  cursor-pointer">
            <BiVideoPlus size={25 } className="text-yt-white text-center"/>
          </div>
          <div className="mx-3 p-3 w-10 hover:bg-yt-light-black rounded-full cursor-pointer">
            <FaRegBell size={20} className="text-yt-white text-center items-center justify-center"/>
          </div>
          {/* sign in method*/}
          <div className="mx-3 items-center cursor-pointer">
           {
            user?(
              <div className="flex items-center gap-2">
                <img src={user.photoURL}
                alt={user.displayName}
                className="w-9 h-9 rounded-full"></img>
                <button className="bg-yt-red py-1 px-4 text-white rounded-md cursor-pointer"
                onClick={handleLogut}>Logut</button>

              </div>
            ):(
              <button onClick={handleGoogleLogin}
              className="bg-yt-red py-1 px-4 text-yt-white rounded-md cursor-pointer">
                Sign in 

              </button>
            )
           }

          </div>

        </div>

      </div>
      {/* some icon  */}


    </div>
  )
}

export default NavBar;

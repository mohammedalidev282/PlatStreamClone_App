import React from "react";
import {MdMic} from "react-icons/md";
import {HiOutlineBars3,HiMagnifyingGlass} from "react-icons/hi2";
import {BiVideoPlus} from "react-icons/bi";
import { FaRegBell } from "react-icons/fa";
import {Link} from "react-router-dom";
import logo from "../assets/yt-logo-2.png";

function NavBar({user,handleGoogleLogin,handleLogut}){
  return(
    <div className="bg-yt-black h-14 flex items-center px-2 sm:px-4 md:pr-5 justify-between fixed w-full z-10">
      {/* hamburger menu + youtube logo*/}
      <div className="flex items-center flex-shrink-0">
        <div className="text-yt-white p-2 text-center text-2xl hover:bg-yt-light-black rounded-full cursor-pointer">
          <HiOutlineBars3/>

        </div>
        <div className="py-5 w-20 sm:w-24 md:w-28 pr-2 sm:pr-3">
          <Link to={"/"}>
          <img src={logo}
          alt="youtube"
          className="object-contain w-24 sm:w-28  md:w-36 h-auto ml">
          </img>
          </Link>

        </div>

      </div>
      {/* searchbox - tablet and desktop*/}
      <div className="hidden sm:flex items-center justify-center flex-1 max-w-[600px] md:ml-8 lg:ml-6 xl:ml-32 mr-2">
        <div className="flex items-center w-full bg-yt-black border border-yt-light-black rounded-l-full h-10 px-4 focus-with">
          <input 
          type="text"
          placeholder="Search"
          className="w-full bg-transparent text-yt-white placeholder-gray-400 focus:outline-none text-sm"/>
          

        </div>
        <button type="button"
        aria-label="Search"
        className="flex items-center h-10 px-4 sm:px-5 md:px-6 bg-yt-light border border-yt-light-black rounded-r-full hover:bg-neutral-800 text-yt-white cursor-pointer">
          <HiMagnifyingGlass/>
        </button>
        <div className="hidden md:flex text-yt-white bg-yt-light-black items-center justify-center rounded-full ml-3 w-10 h-10 p-2 hover:bg-yt-light-black cursor-pointer">
          <MdMic size={23}/>
        </div>

      </div>
      {/*mobile search icon*/}
      <div className="flex sm:hidden text-yt-white p-2 w-20 h-10 items-center justify-center hover:bg-yt-light-black rounded-full cursor-pointer ">
        <HiMagnifyingGlass size={22}/>
      </div>
      {/* right side icons*/}
      <div className="flex items-center justify-center flex-shrink-0">
        <div className="flex items-center">
          {/* create video*/}
          <div className="hidden md:block mr-2 w-10 hover:bg-yt-light-black rounded-full cursor-pointer">
            <BiVideoPlus size={25}
            className="text-yt-white"/>

          </div>
          {/* notifications*/}
          <div className="hidden sm:block mx-1 md:mx-3 w-10 hover:bg-yt-light-black rounded-full cursor-pointer">
            <FaRegBell size={20}
            className="text-yt-white"/>

          </div>
          {/*sign in user*/}
          <div className="mx-1 sm:mx-2 md:mx-3 items-center cursor-pointer">
            {
              user?
              (
              <div className="flex items-center gap-2">
                <img src={user.photoURL}
                alt={user.displayName}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full"></img>
                <button onClick={handleLogut} className="hidden sm:block bg-yt-red py-1 px-3 md:px-4 text-white rounded-md cursor-pointer text-sm">Logut</button>
              </div>
              ):(
                <button onClick={handleGoogleLogin}
                className="bg-yt-red py-1 px-2 sm:px-3 md:px-4 text-yt-white rounded-md cursor-pointer text-xs sm:text-sm">Sign in</button>
              )
            }

          </div>

        </div>

      </div>

      

    </div>
  );

}
export default NavBar;
